const { ethers } = require('hardhat');

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log('Deploying with:', deployer.address);

  const escrow = await ethers.deployContract('OpenBookingEscrow', [deployer.address]);
  await escrow.waitForDeployment();

  console.log('OpenBookingEscrow deployed at:', escrow.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
