import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:5000',
});

// Sample dummy data fallbacks
export const dummyData = {
  customers: [
    { customerId: 1, fullName: 'John Doe', email: 'john@example.com', phone: '1234567890', city: 'New York', status: 'Active' },
    { customerId: 2, fullName: 'Jane Smith', email: 'jane@example.com', phone: '0987654321', city: 'Los Angeles', status: 'Active' },
  ],
  accounts: [
    { FullName: 'John Doe', AccountNo: '123456789', AccountType: 'Savings', Balance: 5000 },
    { FullName: 'Jane Smith', AccountNo: '987654321', AccountType: 'Current', Balance: 10000 },
  ],
  transactions: [
    { TransactionID: 1, FromAccount: '123456789', ToAccount: '987654321', Amount: 1000, TransactionType: 'Transfer', TransactionDateTime: '2023-10-01', Status: 'Success' },
  ],
  loans: [
    { FullName: 'John Doe', LoanType: 'Personal', PrincipalAmount: 50000, EMI: 1000, LoanStatus: 'Active' },
  ],
  notifications: [
    { NotificationID: 1, Message: 'Your account balance is low', NotificationType: 'Alert', SentTime: '2023-10-01T10:00:00Z', IsRead: false },
  ],
};