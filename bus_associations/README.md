# Bus Booking System — Sequelize Associations & Foreign Keys

## Understanding Associations & Foreign Keys

A **foreign key** is a column in one table that references the **primary key** of another table. It enforces referential integrity (a booking cannot reference a non-existent user or bus) and connects related records across tables so we can query them together efficiently.

In this project, the `Bookings` table stores two foreign keys:
- `userId` -> references `Users.id` (records which user made the booking)
- `busId` -> references `Buses.id` (records which bus was booked)

### Defined Sequelize Relationships (`models/index.js`)

1. **Users & Bookings (One-to-Many)** — A user can make multiple bookings, while each booking belongs to one user:
   - `User.hasMany(Booking, { foreignKey: 'userId', as: 'bookings' })`
   - `Booking.belongsTo(User, { foreignKey: 'userId', as: 'user' })`
2. **Buses & Bookings (One-to-Many)** — A bus can have multiple bookings, while each booking belongs to one bus:
   - `Bus.hasMany(Booking, { foreignKey: 'busId', as: 'bookings' })`
   - `Booking.belongsTo(Bus, { foreignKey: 'busId', as: 'bus' })`

---

## Setup & Running

```bash
npm install
npm start       # Starts the Express server on port 3000 and syncs tables
npm run seed    # Optional: inserts sample users, buses, and bookings
```

---

## API Endpoints for Postman

### 1. Create a New User
- **POST** `/users`
```json
{ "name": "John Doe", "email": "john@example.com" }
```

### 2. Create a New Bus
- **POST** `/buses`
```json
{ "busNumber": "MH12AB1234", "totalSeats": 40, "availableSeats": 30 }
```

### 3. Create a New Booking
- **POST** `/bookings`
```json
{ "userId": 1, "busId": 1, "seatNumber": 10 }
```

### 4. Get All Bookings for a Specific User (with Bus Details)
- **GET** `/users/:id/bookings`
```json
[
  {
    "id": 1,
    "seatNumber": 10,
    "bus": {
      "busNumber": "MH12AB1234"
    }
  }
]
```

### 5. Get All Bookings for a Specific Bus (with User Details)
- **GET** `/buses/:id/bookings`
```json
[
  {
    "id": 1,
    "seatNumber": 10,
    "user": {
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
]
```
