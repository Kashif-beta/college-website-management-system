import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDarkMode } from '../../context/DarkModeContext';
import {
  FiLayout, FiBell, FiClipboard, FiUser, FiLogOut,
  FiSun, FiMoon, FiFileText
} from 'react-icons/fi';

const StudentSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useDarkMode();

  const links = [
    { name: 'Dashboard', path: '/student/dashboard', icon: <FiLayout /> },
    { name: 'My Applications', path: '/student/my-applications', icon: <FiClipboard /> },
    { name: 'Results', path: '/student/results', icon: <FiFileText /> },
    { name: 'Notices', path: '/student/notices', icon: <FiBell /> },
    { name: 'Profile', path: '/student/profile', icon: <FiUser /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('studentToken');
    localStorage.removeItem('studentInfo');
    navigate('/student/login');
  };

  return (
    <aside className="w-64 bg-gray-900 text-gray-300 flex flex-col h-full flex-shrink-0 transition-colors duration-300">
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => navigate('/student/dashboard')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-emerald-500/20 transition-transform duration-300 group-hover:scale-110">
            S
          </div>
          <div>
            <h2 className="text-white font-bold text-lg leading-tight group-hover:text-emerald-400 transition-colors">Student Portal</h2>
            <p className="text-xs text-gray-500">XYZ College</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
              location.pathname === link.path 
                ? 'bg-emerald-600/20 text-emerald-400 border-l-2 border-emerald-500 shadow-sm' 
                : 'hover:bg-gray-800 hover:text-white hover:translate-x-1'
            }`}
          >
            <span className={`transition-transform duration-300 ${location.pathname === link.path ? 'scale-110' : ''}`}>{link.icon}</span>
            {link.name}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800 space-y-2">
        <button
          onClick={toggleDarkMode}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 w-full transition-all duration-300 hover:translate-x-1"
        >
          <span className="transition-transform duration-300">{darkMode ? <FiSun /> : <FiMoon />}</span>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 w-full transition-all duration-300 hover:translate-x-1"
        >
          <FiLogOut />
          Logout
        </button>
        <div className="flex items-center gap-3 px-3 py-3 mt-2 rounded-xl bg-gray-800/50 border border-gray-700/50">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-sm font-bold">S</div>
          <div className="text-xs">
            <p className="text-white font-medium">Student</p>
            <p className="text-gray-500">Logged In</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default StudentSidebar;