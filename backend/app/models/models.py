from sqlalchemy import JSON, Column, DateTime, Enum, ForeignKey, Integer, Numeric, String, Text
from sqlalchemy.sql import func
import enum

from app.db.session import Base


class BookingState(str, enum.Enum):
    created = "created"
    funded = "funded"
    checked_in = "checked_in"
    completed = "completed"
    disputed = "disputed"
    refunded = "refunded"
    cancelled = "cancelled"


class Listing(Base):
    __tablename__ = "listings"

    id = Column(Integer, primary_key=True, index=True)
    chain_id = Column(Integer, nullable=False)
    host_wallet = Column(String(64), nullable=False, index=True)
    ipfs_cid = Column(String(128), nullable=False, unique=True)
    title = Column(String(255), nullable=False)
    city = Column(String(120), nullable=False, index=True)
    country = Column(String(120), nullable=False, index=True)
    nightly_price = Column(Numeric(18, 6), nullable=False)
    currency = Column(String(16), nullable=False)
    metadata_json = Column("metadata", JSON, nullable=False, default={})
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    onchain_booking_id = Column(Integer, nullable=False, unique=True, index=True)
    listing_id = Column(Integer, ForeignKey("listings.id"), nullable=True)
    tx_hash = Column(String(128), nullable=True)
    guest_wallet = Column(String(64), nullable=False, index=True)
    host_wallet = Column(String(64), nullable=False, index=True)
    token_address = Column(String(64), nullable=False)
    amount = Column(Numeric(18, 6), nullable=False)
    status = Column(Enum(BookingState), nullable=False, default=BookingState.created)
    check_in_at = Column(DateTime(timezone=True), nullable=True)
    check_out_at = Column(DateTime(timezone=True), nullable=True)
    dispute_reason = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())


class Reputation(Base):
    __tablename__ = "reputation"

    id = Column(Integer, primary_key=True)
    wallet = Column(String(64), unique=True, nullable=False)
    host_score = Column(Integer, nullable=False, default=0)
    guest_score = Column(Integer, nullable=False, default=0)
    completed_bookings = Column(Integer, nullable=False, default=0)
    cancelled_bookings = Column(Integer, nullable=False, default=0)
    disputes_opened = Column(Integer, nullable=False, default=0)
