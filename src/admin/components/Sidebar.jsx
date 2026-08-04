import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDarkMode } from '../../context/DarkModeContext';
import {
  FiLayout, FiUsers, FiBookOpen, FiImage, FiBell, FiLogOut,
  FiSettings, FiSun, FiMoon, FiCalendar, FiGrid
} from 'react-icons/fi';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useDarkMode();

  const links = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <FiLayout /> },
    { name: 'Admissions', path: '/admin/admissions', icon: <FiCalendar /> },
    { name: 'Students', path: '/admin/students', icon: <FiUsers /> },
    { name: 'Courses', path: '/admin/courses', icon: <FiBookOpen /> },
    { name: 'Faculty', path: '/admin/faculty', icon: <FiUsers /> },
    { name: 'Notices', path: '/admin/notices', icon: <FiBell /> },
    { name: 'Gallery', path: '/admin/gallery', icon: <FiImage /> },
    { name: 'Settings', path: '#', icon: <FiSettings /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  return (
    <aside className="w-64 bg-gray-900 text-gray-300 flex flex-col h-full flex-shrink-0">
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
            G
          </div>
          <div>
            <h2 className="text-white font-bold text-lg leading-tight">GEC Admin</h2>
            <p className="text-xs text-gray-500">Control Panel</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${location.pathname === link.path ? 'bg-primary-600/20 text-primary-400 border-l-2 border-primary-500' : 'hover:bg-gray-800 hover:text-white'}`}
          >
            {link.icon}
            {link.name}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800 space-y-2">
        <button
          onClick={toggleDarkMode}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 w-full transition-colors"
        >
          {darkMode ? <FiSun /> : <FiMoon />}
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 w-full transition-colors"
        >
          <FiLogOut />
          Logout
        </button>
        <div className="flex items-center gap-3 px-3 py-3">
          <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-bold">A</div>
          <div className="text-xs">
            <p className="text-white font-medium">Administrator</p>
            <p className="text-gray-500">admin@gec.edu</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;