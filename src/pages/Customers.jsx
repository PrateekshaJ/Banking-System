import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { api } from '../services/api';
import { motion } from 'framer-motion';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    gender: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    aadhaarNumber: '',
    panNumber: '',
  });

  useEffect(() => {
    fetchCustomers();
  }, []);

const fetchCustomers = async () => {
  try {
    setLoading(true);

    const response = await api.get('/customers');

    console.log(response.data);   // add here

    setCustomers(response.data);
  } catch (error) {
    console.error('Error fetching customers:', error);
  } finally {
    setLoading(false);
  }
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/customers', formData);
      setIsModalOpen(false);
      setFormData({
        fullName: '',
        dob: '',
        gender: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        aadhaarNumber: '',
        panNumber: '',
      });
      fetchCustomers();
    } catch (error) {
  console.error('Error fetching customers:', error);
}
  };

const columns = [
  { header: 'Customer ID', key: 'CustomerID' },
  { header: 'Full Name', key: 'FullName' },
  { header: 'Email', key: 'Email' },
  { header: 'Phone', key: 'Phone' },
  { header: 'City', key: 'City' },
  { header: 'Status', key: 'Status' },
];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <Sidebar />
      <div className="ml-64">
        <Navbar />
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-white">Customers</h2>
            <motion.button
              className="btn-primary"
              onClick={() => setIsModalOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Add Customer
            </motion.button>
          </div>
          {loading ? (
            <div className="text-center text-white py-8">Loading customers...</div>
          ) : (
            <Table data={customers} columns={columns} searchable />
          )}
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Customer">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-300 mb-1">Full Name</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full p-2 rounded bg-white/20 text-white border border-white/30"
                required
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1">DOB</label>
              <input
                type="date"
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                className="w-full p-2 rounded bg-white/20 text-white border border-white/30"
                required
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1">Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full p-2 rounded bg-white/20 text-white border border-white/30"
                required
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-300 mb-1">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-2 rounded bg-white/20 text-white border border-white/30"
                required
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full p-2 rounded bg-white/20 text-white border border-white/30"
                required
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1">Address</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full p-2 rounded bg-white/20 text-white border border-white/30"
                required
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1">City</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full p-2 rounded bg-white/20 text-white border border-white/30"
                required
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1">State</label>
              <input
                type="text"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full p-2 rounded bg-white/20 text-white border border-white/30"
                required
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1">Pincode</label>
              <input
                type="text"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                className="w-full p-2 rounded bg-white/20 text-white border border-white/30"
                required
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1">Aadhaar Number</label>
              <input
                type="text"
                value={formData.aadhaarNumber}
                onChange={(e) => setFormData({ ...formData, aadhaarNumber: e.target.value })}
                className="w-full p-2 rounded bg-white/20 text-white border border-white/30"
                required
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-1">PAN Number</label>
              <input
                type="text"
                value={formData.panNumber}
                onChange={(e) => setFormData({ ...formData, panNumber: e.target.value })}
                className="w-full p-2 rounded bg-white/20 text-white border border-white/30"
                required
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-gray-300 hover:text-white"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Add Customer
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Customers;