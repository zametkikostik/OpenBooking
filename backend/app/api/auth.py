from fastapi import APIRouter, HTTPException
from eth_account.messages import encode_defunct
from web3 import Web3

from app.schemas.bookings import WalletLoginRequest

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/wallet-login")
def wallet_login(payload: WalletLoginRequest):
    try:
        signer = Web3().eth.account.recover_message(
            encode_defunct(text=payload.message), signature=payload.signature
        )
    except Exception as exc:
        raise HTTPException(status_code=400, detail="Invalid signature") from exc

    if signer.lower() != payload.wallet.lower():
        raise HTTPException(status_code=401, detail="Wallet mismatch")

    return {"wallet": signer, "token": f"dev-session-{signer[:10]}"}
