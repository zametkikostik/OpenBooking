from pydantic import BaseModel, Field


class ListingCreate(BaseModel):
    chain_id: int = 137
    host_wallet: str
    ipfs_cid: str
    title: str
    city: str
    country: str
    nightly_price: float
    currency: str = Field(default="DAI")
    metadata: dict = Field(default_factory=dict)


class ListingRead(ListingCreate):
    id: int

    class Config:
        from_attributes = True
