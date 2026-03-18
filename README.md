# Delhi EV Charge – Backend API

A production-ready Node.js + Express + MongoDB backend for the Delhi EV Charge app.

---

## 🛠 Tech Stack

| Layer        | Technology              |
|--------------|-------------------------|
| Runtime      | Node.js                 |
| Framework    | Express.js              |
| Database     | MongoDB + Mongoose      |
| Auth         | JWT (JSON Web Tokens)   |
| Payments     | Razorpay                |
| Live Updates | Socket.io               |
| Security     | bcryptjs, CORS          |

---

## 📁 Project Structure

```
delhi-ev-backend/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   ├── authController.js      # Register, login, profile, favourites
│   ├── bookingController.js   # Create, cancel, list bookings
│   ├── stationController.js   # CRUD stations, reviews
│   └── walletController.js    # Wallet balance, Razorpay top-up
├── middleware/
│   └── auth.js                # JWT protect + adminOnly
├── models/
│   ├── User.js                # User schema (wallet, favourites)
│   ├── Station.js             # Station schema (geo-indexed)
│   ├── Booking.js             # Booking schema
│   ├── Review.js              # Review schema (auto-updates rating)
│   └── WalletTransaction.js   # Transaction history
├── routes/
│   ├── auth.js
│   ├── stations.js
│   ├── bookings.js
│   └── wallet.js
├── socket/
│   └── index.js               # Socket.io live availability events
├── seed.js                    # Seed 8 Delhi stations + admin user
├── server.js                  # Main entry point
├── .env.example
└── package.json
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js v18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- Razorpay account (for payments)

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment
```bash
cp .env.example .env
```
Then edit `.env` with your values:
```env
MONGO_URI=mongodb://localhost:27017/delhi_ev_charge
JWT_SECRET=your_secret_key_here
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret
CLIENT_URL=http://localhost:3000
```

### 4. Seed the database
```bash
node seed.js
```
This creates 8 real Delhi stations and an admin account:
- **Email:** admin@delhiev.com
- **Password:** admin123

### 5. Start the server
```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```
Server runs at: `http://localhost:5000`

---

## 📡 API Reference

### Auth
| Method | Endpoint                        | Auth     | Description              |
|--------|---------------------------------|----------|--------------------------|
| POST   | `/api/auth/register`            | Public   | Create account           |
| POST   | `/api/auth/login`               | Public   | Login, get JWT token     |
| GET    | `/api/auth/me`                  | 🔒 User  | Get own profile          |
| PUT    | `/api/auth/profile`             | 🔒 User  | Update name/phone/vehicle|
| PUT    | `/api/auth/change-password`     | 🔒 User  | Change password          |
| POST   | `/api/auth/favourite/:stationId`| 🔒 User  | Toggle favourite station |

### Stations
| Method | Endpoint                    | Auth       | Description              |
|--------|-----------------------------|------------|--------------------------|
| GET    | `/api/stations`             | Public     | List all (with filters)  |
| GET    | `/api/stations/:id`         | Public     | Station detail + reviews |
| POST   | `/api/stations`             | 🔒 Admin   | Create station           |
| PUT    | `/api/stations/:id`         | 🔒 Admin   | Update station           |
| DELETE | `/api/stations/:id`         | 🔒 Admin   | Deactivate station       |
| POST   | `/api/stations/:id/review`  | 🔒 User    | Add review               |

**Query params for GET /api/stations:**
- `chargerType=CCS2,Type 2 AC`
- `minAvailable=1`
- `maxPrice=15`
- `search=connaught`
- `lat=28.63&lng=77.22&radius=5` (km, nearby search)

### Bookings
| Method | Endpoint                    | Auth       | Description              |
|--------|-----------------------------|------------|--------------------------|
| POST   | `/api/bookings`             | 🔒 User    | Create booking           |
| GET    | `/api/bookings/my`          | 🔒 User    | My bookings              |
| GET    | `/api/bookings/:id`         | 🔒 User    | Single booking           |
| PUT    | `/api/bookings/:id/cancel`  | 🔒 User    | Cancel + auto-refund     |
| GET    | `/api/bookings`             | 🔒 Admin   | All bookings             |

**POST /api/bookings body:**
```json
{
  "stationId": "...",
  "vehicle": "Tata Nexon EV",
  "date": "2026-03-20",
  "time": "14:00",
  "durationMinutes": 60,
  "paymentMethod": "wallet"
}
```

### Wallet
| Method | Endpoint                        | Auth    | Description              |
|--------|---------------------------------|---------|--------------------------|
| GET    | `/api/wallet`                   | 🔒 User | Balance + transactions   |
| POST   | `/api/wallet/create-order`      | 🔒 User | Create Razorpay order    |
| POST   | `/api/wallet/verify-payment`    | 🔒 User | Verify & credit wallet   |

---

## ⚡ Socket.io Events

Connect: `http://localhost:5000`

| Event              | Direction       | Payload                                      |
|--------------------|-----------------|----------------------------------------------|
| `station:update`   | Server → Client | `{ stationId, availablePoints, totalPoints }`|
| `subscribe:station`| Client → Server | `stationId`                                  |

Live availability updates fire every 30 seconds and on every booking/cancellation.

---

## 🔐 Authentication

All protected routes require:
```
Authorization: Bearer <your_jwt_token>
```

---

## 💳 Razorpay Payment Flow

1. **Frontend** calls `POST /api/wallet/create-order` → gets `orderId`
2. **Frontend** opens Razorpay checkout with `orderId`
3. **User** completes payment
4. **Frontend** calls `POST /api/wallet/verify-payment` with the 3 Razorpay response fields
5. **Backend** verifies HMAC signature → credits wallet

---

## 🌱 Environment Variables

| Variable              | Description                     | Required |
|-----------------------|---------------------------------|----------|
| `PORT`                | Server port (default 5000)      | No       |
| `MONGO_URI`           | MongoDB connection string        | ✅ Yes   |
| `JWT_SECRET`          | Secret for signing JWTs         | ✅ Yes   |
| `JWT_EXPIRE`          | Token expiry (default `7d`)     | No       |
| `RAZORPAY_KEY_ID`     | Razorpay public key             | ✅ Yes   |
| `RAZORPAY_KEY_SECRET` | Razorpay secret key             | ✅ Yes   |
| `CLIENT_URL`          | Frontend URL for CORS           | No       |
