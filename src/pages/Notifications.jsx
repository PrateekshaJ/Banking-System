import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { api, dummyData } from '../services/api';
import { motion } from 'framer-motion';
import { FaBell, FaCheckCircle } from 'react-icons/fa';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const response = await api.get('/notifications');
      setNotifications(response.data);
      setLoading(false);
    } catch (error) {
      setNotifications(dummyData.notifications);
      setLoading(false);
    }
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif =>
      notif.NotificationID === id ? { ...notif, IsRead: true } : notif
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <Sidebar />
      <div className="ml-64">
        <Navbar />
        <div className="p-6">
          <h2 className="text-2xl font-semibold text-white mb-6">Notifications</h2>
          <div className="space-y-4">
            {loading ? (
              <div className="text-center text-white py-8">Loading notifications...</div>
            ) : (
              notifications.map((notification) => (
                <motion.div
                  key={notification.NotificationID}
                  className={`card ${!notification.IsRead ? 'border-l-4 border-cyan-400' : ''}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <FaBell className={`text-2xl ${notification.IsRead ? 'text-gray-400' : 'text-cyan-400'}`} />
                      <div>
                        <p className={`text-lg ${notification.IsRead ? 'text-gray-300' : 'text-white'}`}>
                          {notification.Message}
                        </p>
                        {!notification.IsRead && (
                          <span className="text-sm text-cyan-400">Unread</span>
                        )}
                      </div>
                    </div>
                    {!notification.IsRead && (
                      <button
                        onClick={() => markAsRead(notification.NotificationID)}
                        className="text-cyan-400 hover:text-cyan-300"
                      >
                        <FaCheckCircle />
                      </button>
                    )}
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

export default Notifications;