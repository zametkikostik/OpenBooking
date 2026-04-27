from app.core.config import settings


def listing_ipfs_url(cid: str) -> str:
    return f"{settings.ipfs_gateway_base.rstrip('/')}/{cid}"
