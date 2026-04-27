// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract OpenBookingEscrow is ReentrancyGuard, Ownable {
    using SafeERC20 for IERC20;

    enum BookingStatus {
        None,
        Created,
        Funded,
        CheckedIn,
        Completed,
        Cancelled,
        Disputed,
        Refunded
    }

    struct Booking {
        uint256 id;
        address guest;
        address host;
        address token;
        uint256 amount;
        uint64 checkInDate;
        uint64 checkOutDate;
        BookingStatus status;
        bytes32 listingCidHash;
    }

    uint256 public bookingCounter;
    address public disputeResolver;
    mapping(uint256 => Booking) public bookings;
    mapping(address => bool) public supportedStablecoins;

    event StablecoinSupportUpdated(address indexed token, bool isSupported);
    event DisputeResolverUpdated(address indexed resolver);
    event BookingCreated(
        uint256 indexed bookingId,
        address indexed guest,
        address indexed host,
        address token,
        uint256 amount,
        bytes32 listingCidHash
    );
    event FundsDeposited(uint256 indexed bookingId, address indexed guest, uint256 amount);
    event CheckInConfirmed(uint256 indexed bookingId, address indexed host);
    event BookingCompleted(uint256 indexed bookingId, address indexed guest);
    event FundsReleased(uint256 indexed bookingId, address indexed host, uint256 amount);
    event BookingDisputed(uint256 indexed bookingId, address indexed raisedBy, string reason);
    event DisputeResolved(uint256 indexed bookingId, bool hostWins, uint256 payout);
    event BookingCancelled(uint256 indexed bookingId, address indexed actor);

    modifier onlyGuest(uint256 bookingId) {
        require(msg.sender == bookings[bookingId].guest, "Only guest");
        _;
    }

    modifier onlyHost(uint256 bookingId) {
        require(msg.sender == bookings[bookingId].host, "Only host");
        _;
    }

    modifier onlyResolverOrOwner() {
        require(msg.sender == disputeResolver || msg.sender == owner(), "Unauthorized resolver");
        _;
    }

    constructor(address initialOwner) Ownable(initialOwner) {}

    function setSupportedStablecoin(address token, bool supported) external onlyOwner {
        supportedStablecoins[token] = supported;
        emit StablecoinSupportUpdated(token, supported);
    }

    function setDisputeResolver(address resolver) external onlyOwner {
        disputeResolver = resolver;
        emit DisputeResolverUpdated(resolver);
    }

    function createBooking(
        address host,
        address token,
        uint256 amount,
        uint64 checkInDate,
        uint64 checkOutDate,
        bytes32 listingCidHash
    ) external returns (uint256 bookingId) {
        require(supportedStablecoins[token], "Unsupported stablecoin");
        require(host != address(0), "Invalid host");
        require(amount > 0, "Amount must be > 0");
        require(checkInDate < checkOutDate, "Invalid dates");

        bookingId = ++bookingCounter;
        bookings[bookingId] = Booking({
            id: bookingId,
            guest: msg.sender,
            host: host,
            token: token,
            amount: amount,
            checkInDate: checkInDate,
            checkOutDate: checkOutDate,
            status: BookingStatus.Created,
            listingCidHash: listingCidHash
        });

        emit BookingCreated(bookingId, msg.sender, host, token, amount, listingCidHash);
    }

    function deposit(uint256 bookingId) external nonReentrant onlyGuest(bookingId) {
        Booking storage booking = bookings[bookingId];
        require(booking.status == BookingStatus.Created, "Invalid status");

        booking.status = BookingStatus.Funded;
        IERC20(booking.token).safeTransferFrom(msg.sender, address(this), booking.amount);
        emit FundsDeposited(bookingId, msg.sender, booking.amount);
    }

    function confirmCheckIn(uint256 bookingId) external onlyHost(bookingId) {
        Booking storage booking = bookings[bookingId];
        require(booking.status == BookingStatus.Funded, "Invalid status");

        booking.status = BookingStatus.CheckedIn;
        emit CheckInConfirmed(bookingId, msg.sender);
    }

    function completeBooking(uint256 bookingId) external nonReentrant onlyGuest(bookingId) {
        Booking storage booking = bookings[bookingId];
        require(booking.status == BookingStatus.CheckedIn, "Invalid status");

        booking.status = BookingStatus.Completed;
        IERC20(booking.token).safeTransfer(booking.host, booking.amount);

        emit BookingCompleted(bookingId, msg.sender);
        emit FundsReleased(bookingId, booking.host, booking.amount);
    }

    function raiseDispute(uint256 bookingId, string calldata reason) external {
        Booking storage booking = bookings[bookingId];
        require(msg.sender == booking.guest || msg.sender == booking.host, "Unauthorized");
        require(
            booking.status == BookingStatus.Funded || booking.status == BookingStatus.CheckedIn,
            "Cannot dispute"
        );

        booking.status = BookingStatus.Disputed;
        emit BookingDisputed(bookingId, msg.sender, reason);
    }

    function resolveDispute(
        uint256 bookingId,
        bool hostWins,
        uint256 hostAmount
    ) external nonReentrant onlyResolverOrOwner {
        Booking storage booking = bookings[bookingId];
        require(booking.status == BookingStatus.Disputed, "Not disputed");
        require(hostAmount <= booking.amount, "Invalid host amount");

        uint256 guestAmount = booking.amount - hostAmount;
        booking.status = hostWins ? BookingStatus.Completed : BookingStatus.Refunded;

        if (hostAmount > 0) IERC20(booking.token).safeTransfer(booking.host, hostAmount);
        if (guestAmount > 0) IERC20(booking.token).safeTransfer(booking.guest, guestAmount);

        emit DisputeResolved(bookingId, hostWins, hostAmount);
    }

    function cancelBeforeFunding(uint256 bookingId) external {
        Booking storage booking = bookings[bookingId];
        require(msg.sender == booking.guest || msg.sender == booking.host, "Unauthorized");
        require(booking.status == BookingStatus.Created, "Cannot cancel");

        booking.status = BookingStatus.Cancelled;
        emit BookingCancelled(bookingId, msg.sender);
    }
}
