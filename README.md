# BankingSystemPro

A modern, premium-looking banking management web app built with React, Tailwind CSS, and connected to a Node.js + Express backend with MySQL.

## Features

- **Login Page**: Secure authentication with glassmorphism design
- **Dashboard**: Overview with statistics, charts, and navigation
- **Customers**: Manage customer data with search and add functionality
- **Accounts**: View account details with sorting and badges
- **Transactions**: Transaction history with status indicators
- **Loans**: Loan management with attractive cards
- **Notifications**: Notification center with read/unread status

## Tech Stack

- React 18
- Tailwind CSS
- React Router DOM
- Axios
- Framer Motion
- Recharts
- Vite

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open [http://localhost:5173](http://localhost:5173) in your browser

## API Endpoints

The app connects to the following backend endpoints:
- GET /customers
- POST /customers
- GET /accounts
- GET /transactions
- GET /loans
- GET /notifications

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx
│   ├── Navbar.jsx
│   ├── StatCard.jsx
│   ├── Table.jsx
│   └── Modal.jsx
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Customers.jsx
│   ├── Accounts.jsx
│   ├── Transactions.jsx
│   ├── Loans.jsx
│   └── Notifications.jsx
├── services/
│   └── api.js
├── App.jsx
├── main.jsx
└── index.css
```

## Build

To build the project for production:

```bash
npm run build
```

## License

This project is for educational purposes as part of a DBMS Banking System project.