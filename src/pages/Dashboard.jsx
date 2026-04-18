import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import { api, dummyData } from '../services/api';
import { FaUsers, FaCreditCard, FaExchangeAlt, FaMoneyBillWave } from 'react-icons/fa';

const Dashboard = () => {
  const [stats, setStats] = useState({
    customers: 0,
    accounts: 0,
    transactions: 0,
    loans: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const [customersRes, accountsRes, transactionsRes, loansRes] = await Promise.all([
          api.get('/customers'),
          api.get('/accounts'),
          api.get('/transactions'),
          api.get('/loans'),
        ]);
        setStats({
          customers: customersRes.data.length,
          accounts: accountsRes.data.length,
          transactions: transactionsRes.data.length,
          loans: loansRes.data.length,
        });
        setLoading(false);
      } catch (error) {
        // Fallback to dummy data
        setStats({
          customers: dummyData.customers.length,
          accounts: dummyData.accounts.length,
          transactions: dummyData.transactions.length,
          loans: dummyData.loans.length,
        });
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Dummy data for charts
  const monthlyTransactions = [
    { month: 'Jan', transactions: 120 },
    { month: 'Feb', transactions: 150 },
    { month: 'Mar', transactions: 180 },
    { month: 'Apr', transactions: 200 },
    { month: 'May', transactions: 170 },
    { month: 'Jun', transactions: 220 },
  ];

  const accountTypes = [
    { name: 'Savings', value: 60, color: '#10b981' },
    { name: 'Current', value: 25, color: '#3b82f6' },
    { name: 'Salary', value: 15, color: '#8b5cf6' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <Sidebar />
      <div className="ml-64">
        <Navbar />
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {loading ? (
              <div className="col-span-full text-center text-white py-8">Loading dashboard...</div>
            ) : (
              <>
                <StatCard title="Total Customers" value={stats.customers} icon={FaUsers} color="from-green-500 to-green-600" />
                <StatCard title="Total Accounts" value={stats.accounts} icon={FaCreditCard} color="from-blue-500 to-blue-600" />
                <StatCard title="Total Transactions" value={stats.transactions} icon={FaExchangeAlt} color="from-purple-500 to-purple-600" />
                <StatCard title="Total Loans" value={stats.loans} icon={FaMoneyBillWave} color="from-orange-500 to-orange-600" />
              </>
            )}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-xl font-semibold text-white mb-4">Monthly Transactions</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyTransactions}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none' }} />
                  <Line type="monotone" dataKey="transactions" stroke="#06b6d4" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="text-xl font-semibold text-white mb-4">Account Types</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={accountTypes}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {accountTypes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;