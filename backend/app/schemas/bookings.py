from datetime import datetime
from pydantic import BaseModel

from app.models.models import BookingState


class BookingCreate(BaseModel):
    onchain_booking_id: int
    guest_wallet: str
    host_wallet: str
    token_address: str
    amount: float
    check_in_at: datetime | None = None
    check_out_at: datetime | None = None


class BookingRead(BookingCreate):
    id: int
    status: BookingState
    tx_hash: str | None = None

    class Config:
        from_attributes = True


class WalletLoginRequest(BaseModel):
    wallet: str
    signature: str
    message: str
