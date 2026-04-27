# OpenBooking (Web3 Monorepo)

Production-oriented decentralized hotel booking platform with on-chain escrow, wallet auth, and IPFS listing metadata.

## Architecture

- `contracts/` — Solidity 0.8.24 + Hardhat escrow protocol
- `backend/` — FastAPI + PostgreSQL orchestration/indexer API
- `frontend/` — Next.js 14 + TypeScript + wagmi/viem dApp UI
- `docker-compose.yml` — local full-stack runtime

## Core Features

- Decentralized listing payloads stored on IPFS (CID indexed in Postgres)
- Booking lifecycle on-chain:
  1. Create booking
  2. Deposit stablecoins (DAI/EURQ-like token)
  3. Host confirms check-in
  4. Guest completes booking => release to host
  5. Dispute + resolver payout split
- Wallet-based authentication endpoint (signature verification)
- Reputation scoring for hosts/guests from booking outcomes
- Event-driven contract emits lifecycle events for backend indexing
- Optional DAO-style resolver hook through `disputeResolver`

## Smart Contracts

`OpenBookingEscrow.sol` includes:
- Reentrancy protection (`ReentrancyGuard`)
- Safe token transfers (`SafeERC20`)
- Supported stablecoin allowlist
- Booking struct + enum status machine
- Dispute flow with split settlement

### Run contract tests

```bash
cd contracts
npm install
npm test
```

## Backend API

FastAPI endpoints:
- `POST /api/v1/auth/wallet-login`
- `POST /api/v1/listings`
- `GET /api/v1/listings` (city/country/price filters)
- `POST /api/v1/bookings`
- `POST /api/v1/bookings/{booking_id}/status/{status}`
- `GET /api/v1/bookings`

Run locally:

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Frontend dApp

Includes:
- MetaMask wallet connect (wagmi connectors)
- Search UI scaffold
- Listing cards
- Booking CTA flow scaffold + transaction UX placeholder

Run locally:

```bash
cd frontend
npm install
npm run dev
```

## Docker (full stack)

```bash
cp .env.example .env
docker compose up --build
```

Services:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8000`
- Hardhat node: `http://localhost:8545`
- Postgres: `localhost:5432`

## Deployment Notes

1. Deploy `OpenBookingEscrow` to Polygon or Arbitrum.
2. Configure allowlisted stablecoins (DAI + EURQ-compatible ERC20).
3. Set backend `ESCROW_CONTRACT_ADDRESS`.
4. Point frontend RPC/API environment variables to production endpoints.
5. Run API and indexer workers separately for scale.

## Security & Production Readiness

- Contract level: non-reentrant state transitions, strict role checks, event auditing.
- API level: typed validation, isolated services, stateless wallet auth endpoint.
- Infra level: containerized services, env-driven config, separable scaling domains.

## Optional Modules

- DAO arbitration: assign governance contract as `disputeResolver`.
- NFT receipt extension: mint booking receipts when booking is funded.
