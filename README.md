# FuelNet

Fuel prepayment network.

## Setup

```bash
npm run install:all # installs packages for server and client
npm run db:generate # generates prisma client folder

# let server serve client dist in same origin
npm run client:build # builds client dist
npm run server:start # serves both api and client dist on http://localhost:3000

```
Or run client and server dev concurrently with `npm run dev` on http://localhost:5173

---

## Auth

- Access token (15 minutes) and refresh token (transient cookie, or 30 days cookie if `rememberMe`), both in `httpOnly` cookies.
- Expired or invalid tokens return `401` status.
- Refresh tokens are rotated (can't be reused).

---

## API contract

- Base URL: `http://localhost:3000/api`
- `?` marks an optional field

### Auth endpoints
| Method | Path | Body | Response |
|---|---|---|---|
| POST | `/auth/register` | `{ name, phone, password }` | `201 { user }` |
| POST | `/auth/login` | `{ phone, password, rememberMe? }` | `200 { user }` |
| POST | `/auth/refresh` | none | `204` |
| POST | `/auth/logout` | none | `204` |
| GET | `/auth/me` | none | `200 { user }` |

`user` = `{ id, name, phone, role }`
### Stations
| Method | Path | Response |
|---|---|---|
| GET | `/stations` | `[{ id, name, city, status, balance }]` |
| GET | `/stations/:id` | `{ id, name, city, status, balance }` |

`balance` is the logged-in user's allocation at that station (string).

### Wallet (all POSTs need `Idempotency-Key`)
| Method | Path | Body | What it does |
|---|---|---|---|
| GET | `/wallet` | none | `{ balance, allocations: [{ stationId, stationName, balance }] }` |
| POST | `/wallet/topup` | `{ amount }` | placeholder top-up, adds to wallet |
| POST | `/wallet/allocate` | `{ stationId, amount }` | from wallet to station |
| POST | `/wallet/release` | `{ stationId, amount }` | from station to wallet (unused only) |
| POST | `/wallet/move` | `{ fromStationId, toStationId, amount }` | station A to station B |
| POST | `/wallet/send` | `{ phone, amount }` | my wallet to another user's wallet |
| POST | `/stations/:id/pay` | `{ amount }` | pay fuel from allocation at this station |

All of these return `201` with transaction in response body:
```json
{
  "id": 1,
  "type": "PAYMENT",
  "status": "SUCCEEDED",
  "amount": "8000.00",
  "walletBalance": "2000.00",
  "fromStation": { "id": "...", "name": "Station A" },
  "toStation": null,
  "createdAt": "2026-11-14T10:30:00.000Z"
}
```
`type`: `TOPUP | ALLOCATE | RELEASE | PAYMENT | STATION_TRANSFER | USER_TRANSFER`
`status`: `SUCCEEDED | FAILED`

On failure the response is an error as below, and the attempt appears in history as `FAILED`.

### History
| Method | Path | Response |
|---|---|---|
| GET | `/transactions` | `{ items: [receipt] }` |
| GET | `/transactions/:id` | single receipt (only the owner or recipient can read it) |

### Errors (all endpoints)
```json
{ "error": { "code": "INSUFFICIENT_FUNDS", "message": "Not enough balance at this station" } }
```
Codes: `VALIDATION_ERROR` 400, `UNAUTHENTICATED` 401, `NOT_FOUND` 404, `CONFLICT` 409, `INSUFFICIENT_FUNDS` 422, `INTERNAL` 500

---

## Pages

| Route | Page | Uses |
|---|---|---|
| `/` | Dashboard: wallet balance, allocations per station, quick actions | `GET /wallet` |
| `/login`, `/register` | Auth forms | `/auth/*` |
| `/topup` | Placeholder top-up form (labeled "Demo, no real payment") | `POST /wallet/topup` |
| `/stations` | Station list with my balance at each | `GET /stations` |
| `/stations/:id` | Station page: allocate, release, move, pay | wallet + pay endpoints |
| `/send` | Send money to another user by phone | `POST /wallet/send` |
| `/transactions` | Transaction list with status badges, load more via `nextCursor` | `GET /transactions` |
| `/receipts/:id` | Confirmation screen: success check, operation number, amount, time | `GET /transactions/:id` |

---

## Money

- **Wallet**: free balance.
- **Allocation**: money reserved for one station.
- Money flow: "topup" goes to wallet, "allocate" moves from wallet to a station balance, "pay" withdraws from a station balance, "release" moves fron a station balance to wallet, "move" moves from a station to another, "send" moves from user wallet to another user's wallet.
- Currency is SDG with two decimal places sent as `string` in JSON (`"30000.00"`).
- Every money request needs an `Idempotency-Key` header (any unique string, e.g. a UUID). Repeating the same key returns the original receipt instead of charging again.
- Operations have operation number.
