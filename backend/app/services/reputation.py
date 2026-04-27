from sqlalchemy.orm import Session

from app.models.models import Reputation


def touch_reputation(db: Session, wallet: str) -> Reputation:
    rep = db.query(Reputation).filter(Reputation.wallet == wallet).first()
    if not rep:
        rep = Reputation(wallet=wallet)
        db.add(rep)
        db.flush()
    return rep


def mark_booking_completed(db: Session, guest_wallet: str, host_wallet: str):
    guest = touch_reputation(db, guest_wallet)
    host = touch_reputation(db, host_wallet)
    guest.completed_bookings += 1
    host.completed_bookings += 1
    guest.guest_score += 2
    host.host_score += 3


def mark_dispute_opened(db: Session, wallet: str):
    rep = touch_reputation(db, wallet)
    rep.disputes_opened += 1
