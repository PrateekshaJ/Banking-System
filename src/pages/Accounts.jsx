import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { api, dummyData } from '../services/api';
import { motion } from 'framer-motion';
import { FaSort } from 'react-icons/fa';

const Accounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [sortOrder, setSortOrder] = useState('asc');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    setLoading(true);
    try {
      const response = await api.get('/accounts');
      setAccounts(response.data);
      setLoading(false);
    } catch (error) {
      setAccounts(dummyData.accounts);
      setLoading(false);
    }
  };

  const sortedAccounts = [...accounts].sort((a, b) => {
    return sortOrder === 'asc' ? a.Balance - b.Balance : b.Balance - a.Balance;
  });

  const getBadgeColor = (type) => {
    switch (type) {
      case 'Savings': return 'bg-green-500';
      case 'Current': return 'bg-blue-500';
      case 'Salary': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <Sidebar />
      <div className="ml-64">
        <Navbar />
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-white">Accounts</h2>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="flex items-center space-x-2 text-cyan-400 hover:text-cyan-300"
            >
              <FaSort />
              <span>Sort by Balance ({sortOrder === 'asc' ? 'Low to High' : 'High to Low'})</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-full text-center text-white py-8">Loading accounts...</div>
            ) : (
              sortedAccounts.map((account, index) => (
                <motion.div
                  key={index}
                  className="card"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-white">{account.FullName}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs text-white ${getBadgeColor(account.AccountType)}`}>
                      {account.AccountType}
                    </span>
                  </div>
                  <p className="text-gray-300 mb-2">Account: {account.AccountNo}</p>
                  <p className="text-2xl font-bold text-cyan-400">₹{account.Balance.toLocaleString()}</p>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accounts;