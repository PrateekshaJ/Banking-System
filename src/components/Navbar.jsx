import { FaUser, FaBell } from 'react-icons/fa';

const Navbar = () => {
  return (
    <div className="bg-white/10 backdrop-blur-md border-b border-white/20 px-6 py-4 flex justify-between items-center ml-64">
      <h2 className="text-xl font-semibold text-white">Dashboard</h2>
      <div className="flex items-center space-x-4">
        <FaBell className="text-gray-300 hover:text-cyan-400 cursor-pointer" />
        <div className="flex items-center space-x-2 text-white">
          <FaUser className="text-cyan-400" />
          <span>Admin User</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;