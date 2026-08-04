import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { FiUsers, FiBookOpen, FiBell, FiCalendar, FiTrendingUp, FiTrendingDown, FiPlus, FiEye, FiImage, FiClipboard } from 'react-icons/fi';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/dashboard/stats').then(res => setStats(res.data)).catch(() => {});
  }, []);

  const statCards = [
    { title: 'Total Admissions', value: stats?.stats?.totalAdmissions ?? 1245, icon: <FiUsers size={22} />, change: '+12%', up: true, color: 'from-blue-500 to-blue-600' },
    { title: 'Active Students', value: stats?.stats?.totalFaculty ?? 3890, icon: <FiBookOpen size={22} />, change: '+5%', up: true, color: 'from-purple-500 to-purple-600' },
    { title: 'Total Courses', value: stats?.stats?.totalCourses ?? 42, icon: <FiCalendar size={22} />, change: '+2', up: true, color: 'from-emerald-500 to-emerald-600' },
    { title: 'Active Notices', value: stats?.stats?.totalNotices ?? 18, icon: <FiBell size={22} />, change: '-3', up: false, color: 'from-orange-500 to-orange-600' },
  ];

  const quickActions = [
    { label: 'Add Notice', icon: <FiPlus size={16} />, path: '/admin/notices', color: 'hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-800' },
    { label: 'Add Course', icon: <FiPlus size={16} />, path: '/admin/courses', color: 'hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-200 dark:hover:border-purple-800' },
    { label: 'View Admissions', icon: <FiEye size={16} />, path: '/admin/admissions', color: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-200 dark:hover:border-emerald-800' },
    { label: 'Manage Gallery', icon: <FiImage size={16} />, path: '/admin/gallery', color: 'hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-200 dark:hover:border-amber-800' },
  ];

  const activities = [
    'New admission application received',
    'Course "B.Tech CSE" updated',
    'Notice published: Exam Schedule',
    'New faculty member added',
    'Gallery updated with 5 new images',
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Tuesday, August 4, 2026</p>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4 stagger-children">
        {statCards.map((card, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-200 dark:border-gray-700/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-black/30 card-hover"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2.5 rounded-xl bg-gradient-to-br ${card.color} text-white shadow-lg`}>
                {card.icon}
              </div>
              <span className={`flex items-center text-xs font-semibold px-2 py-1 rounded-full ${card.up ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400' : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'}`}>
                {card.up ? <FiTrendingUp size={10} className="mr-1" /> : <FiTrendingDown size={10} className="mr-1" />}
                {card.change}
              </span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{card.title}</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{card.value.toLocaleString()}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700/50 transition-all duration-300 hover:shadow-lg">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-indigo-600 dark:text-indigo-400">
              <FiClipboard size={18} />
            </div>
            <h3 className="font-bold text-gray-900 dark:text-white">Recent Activity</h3>
          </div>
          <ul className="space-y-3">
            {activities.map((act, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-purple-500 flex-shrink-0" />
                <span className="flex-1">{act}</span>
                <span className="text-xs text-gray-400">{i + 1}h ago</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700/50 transition-all duration-300 hover:shadow-lg">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg text-emerald-600 dark:text-emerald-400">
              <FiPlus size={18} />
            </div>
            <h3 className="font-bold text-gray-900 dark:text-white">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, i) => (
              <button
                key={i}
                onClick={() => navigate(action.path)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl bg-gray-50 dark:bg-gray-700/30 text-gray-600 dark:text-gray-400 text-sm font-medium border border-transparent transition-all duration-300 hover:-translate-y-0.5 ${action.color}`}
              >
                {action.icon}
                {action.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;