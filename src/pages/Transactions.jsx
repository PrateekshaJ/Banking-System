import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Table from '../components/Table';
import { api, dummyData } from '../services/api';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const response = await api.get('/transactions');
      setTransactions(response.data);
      setLoading(false);
    } catch (error) {
      setTransactions(dummyData.transactions);
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Success': return 'text-green-400';
      case 'Failed': return 'text-red-400';
      case 'Pending': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  const columns = [
    { header: 'Transaction ID', key: 'TransactionID' },
    { header: 'From Account', key: 'FromAccount' },
    { header: 'To Account', key: 'ToAccount' },
    { header: 'Amount', key: 'Amount' },
    { header: 'Type', key: 'TransactionType' },
    { header: 'Date', key: 'TransactionDateTime' },
    {
      header: 'Status',
      key: 'Status',
      render: (value) => <span className={getStatusColor(value)}>{value}</span>
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <Sidebar />
      <div className="ml-64">
        <Navbar />
        <div className="p-6">
          <h2 className="text-2xl font-semibold text-white mb-6">Transactions</h2>
          {loading ? (
            <div className="text-center text-white py-8">Loading transactions...</div>
          ) : (
            <Table data={transactions} columns={columns} searchable />
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;