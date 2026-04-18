import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaTachometerAlt, FaUsers, FaCreditCard, FaExchangeAlt, FaMoneyBillWave, FaBell, FaSignOutAlt } from 'react-icons/fa';

const Sidebar = () => {
  const menuItems = [
    { to: '/dashboard', icon: FaTachometerAlt, label: 'Dashboard' },
    { to: '/customers', icon: FaUsers, label: 'Customers' },
    { to: '/accounts', icon: FaCreditCard, label: 'Accounts' },
    { to: '/transactions', icon: FaExchangeAlt, label: 'Transactions' },
    { to: '/loans', icon: FaMoneyBillWave, label: 'Loans' },
    { to: '/notifications', icon: FaBell, label: 'Notifications' },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white h-screen fixed left-0 top-0 z-10">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-cyan-400">BankingSystemPro</h1>
      </div>
      <nav className="mt-8">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'bg-cyan-600 text-white' : ''}`
              }
            >
              <Icon />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
      <div className="absolute bottom-6 left-6 right-6">
        <button className="sidebar-link w-full justify-center">
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;