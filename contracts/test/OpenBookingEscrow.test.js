const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('OpenBookingEscrow', function () {
  async function deployFixture() {
    const [owner, guest, host, resolver] = await ethers.getSigners();

    const Token = await ethers.getContractFactory('MockERC20');
    const dai = await Token.deploy('Dai Stablecoin', 'DAI');

    const Escrow = await ethers.getContractFactory('OpenBookingEscrow');
    const escrow = await Escrow.deploy(owner.address);

    await escrow.setSupportedStablecoin(dai.target, true);
    await escrow.setDisputeResolver(resolver.address);

    await dai.mint(guest.address, ethers.parseUnits('1000', 18));

    return { owner, guest, host, resolver, dai, escrow };
  }

  it('creates and completes booking lifecycle', async function () {
    const { guest, host, dai, escrow } = await deployFixture();

    const tx = await escrow.connect(guest).createBooking(
      host.address,
      dai.target,
      ethers.parseUnits('100', 18),
      1710000000,
      1710086400,
      ethers.id('ipfs://listing')
    );
    await tx.wait();

    await dai.connect(guest).approve(escrow.target, ethers.parseUnits('100', 18));
    await escrow.connect(guest).deposit(1);

    await escrow.connect(host).confirmCheckIn(1);
    await escrow.connect(guest).completeBooking(1);

    expect(await dai.balanceOf(host.address)).to.equal(ethers.parseUnits('100', 18));
  });

  it('resolves dispute with split payout', async function () {
    const { guest, host, resolver, dai, escrow } = await deployFixture();

    await escrow.connect(guest).createBooking(
      host.address,
      dai.target,
      ethers.parseUnits('80', 18),
      1710000000,
      1710086400,
      ethers.id('ipfs://listing-2')
    );

    await dai.connect(guest).approve(escrow.target, ethers.parseUnits('80', 18));
    await escrow.connect(guest).deposit(1);
    await escrow.connect(guest).raiseDispute(1, 'room mismatch');

    await escrow.connect(resolver).resolveDispute(1, false, ethers.parseUnits('20', 18));

    expect(await dai.balanceOf(host.address)).to.equal(ethers.parseUnits('20', 18));
    expect(await dai.balanceOf(guest.address)).to.equal(ethers.parseUnits('980', 18));
  });
});
