# Personal Investment Portfolio Tracker

A full-stack MERN application that lets users track their stock investments, monitor real-time prices, and visualize portfolio performance and asset allocation.

## Features

**Authentication**
- User registration and login with hashed passwords (bcrypt)
- JWT-based session authentication
- Protected routes on both frontend and backend

**Portfolio Management**
- Add stocks with quantity and buy price
- Remove stocks from portfolio
- View complete holdings with live market data

**Dashboard**
- Total investment amount
- Current portfolio value
- Overall profit/loss with percentage
- Asset allocation summary

**Charts**
- Investment vs current value bar chart
- Asset allocation pie chart

**External API Integration**
- Live stock prices and daily change percentage via Alpha Vantage

## Tech Stack

**Frontend:** React, React Router, Axios, Chart.js
**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt

## Folder Structure

```
portfolio-tracker/
├── README.md
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── api/
│       │   └── axios.js
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── StockCard.jsx
│       │   ├── AddStockForm.jsx
│       │   ├── PortfolioChart.jsx
│       │   ├── AllocationChart.jsx
│       │   └── PrivateRoute.jsx
│       ├── pages/
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Dashboard.jsx
│       │   └── Portfolio.jsx
│       ├── App.jsx
│       ├── index.js
│       └── index.css
└── backend/
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── authController.js
    │   └── portfolioController.js
    ├── middleware/
    │   └── auth.js
    ├── models/
    │   ├── User.js
    │   └── Stock.js
    ├── routes/
    │   ├── authRoutes.js
    │   └── portfolioRoutes.js
    └── server.js
```

## Installation

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- Alpha Vantage API key ([get one free here](https://www.alphavantage.co/support/#api-key))

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# fill in MONGO_URI, JWT_SECRET, ALPHA_VANTAGE_API_KEY in .env
npm run dev
```
Server runs on `http://localhost:5000`

### Frontend Setup
```bash
cd frontend
npm install
npm start
```
App runs on `http://localhost:3000`

## API Endpoints

### Auth
| Method | Endpoint | Description | Access |
|--------|----------|--------------|--------|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login and receive JWT | Public |
| GET | `/api/auth/profile` | Get logged-in user profile | Private |

### Portfolio
| Method | Endpoint | Description | Access |
|--------|----------|--------------|--------|
| GET | `/api/portfolio` | Get all stocks with live prices | Private |
| POST | `/api/portfolio` | Add a new stock | Private |
| DELETE | `/api/portfolio/:id` | Remove a stock | Private |
| GET | `/api/portfolio/dashboard` | Get investment summary and allocation | Private |

## Screenshots

_Add screenshots of the Login, Dashboard, and Portfolio pages here._

| Login | Dashboard | Portfolio |
|-------|-----------|-----------|
| _screenshot_ | _screenshot_ | _screenshot_ |
