import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { FiBookOpen, FiBell, FiClipboard, FiCalendar, FiArrowRight, FiFileText, FiUser, FiGrid } from 'react-icons/fi';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    const info = localStorage.getItem('studentInfo');
    if (info) setStudent(JSON.parse(info));
    api.get('/notices').then(res => setNotices(res.data.slice(0, 3))).catch(() => {});
  }, []);

  const quickLinks = [
    { label: 'View Notices', icon: <FiBell size={18} />, action: () => navigate('/student/notices'), color: 'from-amber-500 to-orange-500' },
    { label: 'My Applications', icon: <FiClipboard size={18} />, action: () => navigate('/student/my-applications'), color: 'from-emerald-500 to-teal-500' },
    { label: 'Results', icon: <FiFileText size={18} />, action: () => navigate('/student/results'), color: 'from-blue-500 to-indigo-500' },
    { label: 'My Profile', icon: <FiUser size={18} />, action: () => navigate('/student/profile'), color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-8 text-white shadow-lg">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-24 h-24 bg-white/10 rounded-full blur-xl" />
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {student?.name || 'Student'}! 👋</h1>
          <p className="text-emerald-100">Roll No: {student?.rollNo || 'N/A'} | Course: {student?.course || 'N/A'}</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-5">
        {[
          { title: 'My Course', value: student?.course || 'Not Assigned', icon: <FiBookOpen size={22} />, color: 'bg-blue-500', shadow: 'shadow-blue-500/25' },
          { title: 'New Notices', value: notices.length, icon: <FiBell size={22} />, color: 'bg-amber-500', shadow: 'shadow-amber-500/25' },
          { title: 'Applications', value: '1 Pending', icon: <FiClipboard size={22} />, color: 'bg-emerald-500', shadow: 'shadow-emerald-500/25' },
          { title: 'Attendance', value: '85%', icon: <FiCalendar size={22} />, color: 'bg-purple-500', shadow: 'shadow-purple-500/25' },
        ].map((card, i) => (
          <div key={i} className={`group bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${card.shadow} cursor-pointer`}>
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl ${card.color} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}>{card.icon}</div>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{card.title}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Notices + Quick Links */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Latest Notices */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:shadow-lg">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-gray-900 dark:text-white text-lg">Latest Notices</h3>
            <button onClick={() => navigate('/student/notices')} className="text-sm text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium flex items-center gap-1 transition-colors">
              View All <FiArrowRight size={14} />
            </button>
          </div>
          <ul className="space-y-3">
            {notices.length === 0 && <li className="text-gray-500 dark:text-gray-400 text-sm py-4 text-center">No notices available.</li>}
            {notices.map((n, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/30 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors cursor-pointer">
                <div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0 animate-pulse" />
                <span className="truncate">{n.title}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links - WORKING BUTTONS */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:shadow-lg">
          <div className="flex items-center gap-2 mb-5">
            <FiGrid className="text-emerald-500" size={20} />
            <h3 className="font-bold text-gray-900 dark:text-white text-lg">Quick Links</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {quickLinks.map((link, i) => (
              <button
                key={i}
                onClick={link.action}
                className={`group relative overflow-hidden p-4 rounded-xl bg-gradient-to-br ${link.color} text-white font-medium text-sm transition-all duration-300 hover:shadow-lg hover:shadow-${link.color.split('-')[1]}-500/30 hover:-translate-y-0.5 active:scale-95 text-left`}
              >
                <div className="relative z-10 flex flex-col gap-2">
                  <span className="opacity-90 group-hover:scale-110 transition-transform duration-300">{link.icon}</span>
                  <span>{link.label}</span>
                </div>
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;