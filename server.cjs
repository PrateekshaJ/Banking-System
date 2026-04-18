const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '#Purnima81',
  database: 'bankingsystempro'
});

db.connect((err) => {
  if (err) {
    console.log('Database connection failed:', err);
  } else {
    console.log('MySQL Connected');
  }
});

app.get('/customers', (req, res) => {
  db.query('SELECT * FROM Customer', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.get('/accounts', (req, res) => {
  db.query(`
    SELECT c.FullName, a.AccountNo, a.AccountType, a.Balance
    FROM Account a
    JOIN Customer c ON a.CustomerID = c.CustomerID
  `, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.get('/transactions', (req, res) => {
  db.query('SELECT * FROM TransactionDetails', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.get('/loans', (req, res) => {
  db.query(`
    SELECT c.FullName, l.LoanType, l.PrincipalAmount, l.EMI, l.LoanStatus
    FROM Loan l
    JOIN Customer c ON l.CustomerID = c.CustomerID
  `, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.get('/notifications', (req, res) => {
  db.query('SELECT * FROM Notifications', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});