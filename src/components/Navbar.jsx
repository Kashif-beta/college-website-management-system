import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import { FiSun, FiMoon, FiMenu, FiX, FiUser, FiShield, FiLogIn, FiChevronRight } from 'react-icons/fi';

const Navbar = () => {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginDrawer, setLoginDrawer] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Courses', path: '/courses' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Faculty', path: '/faculty' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
    { name: 'Student Corner', path: '/student-corner' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm transform group-hover:scale-110 transition-transform duration-300">
                GEC
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
                Gandhi Engineering  <span className="text-accent-500">College</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${isActive(link.path)
                    ? 'text-primary-600 dark:text-primary-400 bg-primary-50/80 dark:bg-primary-900/20'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/80 dark:hover:bg-gray-800/80'
                    }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary-500" />
                  )}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={toggleDarkMode}
                className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-gray-700 hover:scale-105 active:scale-95 transition-all duration-300"
                aria-label="Toggle Dark Mode"
              >
                {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
              </button>

              <button
                onClick={() => setLoginDrawer(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold text-sm hover:shadow-lg hover:shadow-gray-900/20 dark:hover:shadow-white/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                <FiLogIn size={16} />
                Login
              </button>

              <Link
                to="/admissions"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-500 to-orange-500 hover:from-accent-600 hover:to-orange-600 text-white font-semibold text-sm shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                Apply Now
              </Link>
            </div>

            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-yellow-400"
              >
                {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-t border-gray-200 dark:border-gray-800 animate-fade-in">
            <div className="px-4 pt-2 pb-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-all ${isActive(link.path)
                    ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                >
                  {link.name}
                </Link>
              ))}
              <button
                onClick={() => { setMobileOpen(false); setLoginDrawer(true); }}
                className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold text-sm"
              >
                <FiLogIn size={16} />
                Login
              </button>
              <Link
                to="/admissions"
                onClick={() => setMobileOpen(false)}
                className="block mt-2 text-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-500 to-orange-500 text-white font-semibold"
              >
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Login Drawer */}
      {loginDrawer && (
        <>
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 animate-fade-in"
            onClick={() => setLoginDrawer(false)}
          />
          <div className="fixed right-0 top-0 h-full w-80 bg-white dark:bg-gray-900 shadow-2xl z-50 transform animate-slide-in-right border-l border-gray-200 dark:border-gray-800">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Login Portal</h2>
                <button
                  onClick={() => setLoginDrawer(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => { setLoginDrawer(false); navigate('/admin/login'); }}
                  className="w-full flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5 transition-all duration-300 group"
                >
                  <div className="p-2 bg-white/20 rounded-lg">
                    <FiShield size={20} />
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-semibold">Admin Login</p>
                    <p className="text-xs text-white/70">Manage college data</p>
                  </div>
                  <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => { setLoginDrawer(false); navigate('/student/login'); }}
                  className="w-full flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all duration-300 group"
                >
                  <div className="p-2 bg-white/20 rounded-lg">
                    <FiUser size={20} />
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-semibold">Student Login</p>
                    <p className="text-xs text-white/70">Access your portal</p>
                  </div>
                  <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="mt-8 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                  Don't have an account? <br />
                  <Link to="/admissions" onClick={() => setLoginDrawer(false)} className="text-primary-600 dark:text-primary-400 font-medium hover:underline">Apply for admission</Link>
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;