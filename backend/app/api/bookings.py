from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.models import Booking, BookingState
from app.schemas.bookings import BookingCreate
from app.services import reputation

router = APIRouter(prefix="/bookings", tags=["bookings"])


@router.post("")
def create_booking(payload: BookingCreate, db: Session = Depends(get_db)):
    booking = Booking(**payload.model_dump(), status=BookingState.created)
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return booking


@router.post("/{booking_id}/status/{status}")
def update_status(booking_id: int, status: BookingState, db: Session = Depends(get_db)):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")

    booking.status = status
    if status == BookingState.completed:
        reputation.mark_booking_completed(db, booking.guest_wallet, booking.host_wallet)
    if status == BookingState.disputed:
        reputation.mark_dispute_opened(db, booking.guest_wallet)

    db.add(booking)
    db.commit()
    db.refresh(booking)
    return booking


@router.get("")
def list_bookings(db: Session = Depends(get_db)):
    return db.query(Booking).order_by(Booking.id.desc()).limit(100).all()
