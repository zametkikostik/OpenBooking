import asyncio
import json
from pathlib import Path

from web3 import Web3

from app.core.config import settings


class ChainEventListener:
    def __init__(self):
        self.w3 = Web3(Web3.HTTPProvider(settings.rpc_url))

    async def run_forever(self):
        abi_path = Path(__file__).resolve().parents[3] / "contracts" / "artifacts" / "contracts" / "OpenBookingEscrow.sol" / "OpenBookingEscrow.json"
        if not abi_path.exists() or not settings.escrow_contract_address:
            while True:
                await asyncio.sleep(30)
            
        with abi_path.open() as f:
            abi = json.load(f)["abi"]
        contract = self.w3.eth.contract(address=settings.escrow_contract_address, abi=abi)
        booking_created_filter = contract.events.BookingCreated.create_filter(from_block="latest")

        while True:
            for event in booking_created_filter.get_new_entries():
                print("BookingCreated", event["args"])
            await asyncio.sleep(5)
