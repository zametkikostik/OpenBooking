from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.models import Listing
from app.schemas.listings import ListingCreate

router = APIRouter(prefix="/listings", tags=["listings"])


@router.post("")
def create_listing(payload: ListingCreate, db: Session = Depends(get_db)):
    listing = Listing(
        chain_id=payload.chain_id,
        host_wallet=payload.host_wallet,
        ipfs_cid=payload.ipfs_cid,
        title=payload.title,
        city=payload.city,
        country=payload.country,
        nightly_price=payload.nightly_price,
        currency=payload.currency,
        metadata_json=payload.metadata,
    )
    db.add(listing)
    db.commit()
    db.refresh(listing)
    return listing


@router.get("")
def search_listings(
    city: str | None = Query(default=None),
    country: str | None = Query(default=None),
    min_price: float | None = Query(default=None),
    max_price: float | None = Query(default=None),
    db: Session = Depends(get_db),
):
    query = db.query(Listing)
    if city:
        query = query.filter(Listing.city.ilike(f"%{city}%"))
    if country:
        query = query.filter(Listing.country.ilike(f"%{country}%"))
    if min_price is not None:
        query = query.filter(Listing.nightly_price >= min_price)
    if max_price is not None:
        query = query.filter(Listing.nightly_price <= max_price)
    return query.order_by(Listing.id.desc()).limit(100).all()
