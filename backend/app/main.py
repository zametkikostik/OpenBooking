from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.api import auth, bookings, listings
from app.core.config import settings
from app.db.session import Base, engine
from app.services.event_listener import ChainEventListener


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    listener = ChainEventListener()
    # Background task can be enabled in production worker process.
    # asyncio.create_task(listener.run_forever())
    _ = listener
    yield


app = FastAPI(title=settings.app_name, lifespan=lifespan)
app.include_router(auth.router, prefix=settings.api_v1_prefix)
app.include_router(listings.router, prefix=settings.api_v1_prefix)
app.include_router(bookings.router, prefix=settings.api_v1_prefix)


@app.get('/health')
def healthcheck():
    return {'ok': True}
