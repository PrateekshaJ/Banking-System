import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { api, dummyData } from '../services/api';
import { motion } from 'framer-motion';
import { FaMoneyBillWave, FaCalendarAlt, FaCheckCircle, FaClock } from 'react-icons/fa';

const Loans = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    setLoading(true);
    try {
      const response = await api.get('/loans');
      setLoans(response.data);
      setLoading(false);
    } catch (error) {
      setLoans(dummyData.loans);
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    return status === 'Active' ? <FaCheckCircle className="text-green-400" /> : <FaClock className="text-yellow-400" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <Sidebar />
      <div className="ml-64">
        <Navbar />
        <div className="p-6">
          <h2 className="text-2xl font-semibold text-white mb-6">Loans</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-full text-center text-white py-8">Loading loans...</div>
            ) : (
              loans.map((loan, index) => (
                <motion.div
                  key={index}
                  className="card"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <FaMoneyBillWave className="text-3xl text-cyan-400" />
                    {getStatusIcon(loan.LoanStatus)}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{loan.FullName}</h3>
                  <p className="text-gray-300 mb-1">Type: {loan.LoanType}</p>
                  <p className="text-gray-300 mb-1">Principal: ₹{loan.PrincipalAmount.toLocaleString()}</p>
                  <div className="flex items-center text-gray-300">
                    <FaCalendarAlt className="mr-2" />
                    <span>EMI: ₹{loan.EMI.toLocaleString()}</span>
                  </div>
                  <div className="mt-4 flex items-center">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      loan.LoanStatus === 'Active' ? 'bg-green-500' : 'bg-yellow-500'
                    } text-white`}>
                      {loan.LoanStatus}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loans;