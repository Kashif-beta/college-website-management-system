import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';
import { FiLock, FiMail, FiUser, FiShield } from 'react-icons/fi';

const StudentLogin = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', rollNo: '', course: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isRegister) {
        const { data } = await api.post('/students/register', form);
        localStorage.setItem('studentToken', data.token);
        localStorage.setItem('studentInfo', JSON.stringify(data));
        navigate('/student/dashboard');
      } else {
        const { data } = await api.post('/students/login', { email: form.email, password: form.password });
        localStorage.setItem('studentToken', data.token);
        localStorage.setItem('studentInfo', JSON.stringify(data));
        navigate('/student/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-gray-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-4">
            <FiShield className="text-white" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">
            {isRegister ? 'Student Registration' : 'Student Login'}
          </h1>
          <p className="text-gray-400 text-sm">XYZ College Student Portal</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-200 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <>
              <div className="relative">
                <FiUser className="absolute left-3 top-3 text-gray-400" size={18} />
                <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" required className="w-full pl-10 pr-4 py-2.5 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div className="relative">
                <FiUser className="absolute left-3 top-3 text-gray-400" size={18} />
                <input name="rollNo" value={form.rollNo} onChange={handleChange} placeholder="Roll Number" required className="w-full pl-10 pr-4 py-2.5 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
              <input name="course" value={form.course} onChange={handleChange} placeholder="Course" required className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" required className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </>
          )}

          <div className="relative">
            <FiMail className="absolute left-3 top-3 text-gray-400" size={18} />
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email Address" required className="w-full pl-10 pr-4 py-2.5 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>

          <div className="relative">
            <FiLock className="absolute left-3 top-3 text-gray-400" size={18} />
            <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Password" required className="w-full pl-10 pr-4 py-2.5 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>

          <button type="submit" disabled={loading} className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-lg transition-all disabled:opacity-50">
            {loading ? 'Please wait...' : isRegister ? 'Register' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button onClick={() => { setIsRegister(!isRegister); setError(''); }} className="text-emerald-400 hover:text-emerald-300 font-medium">
            {isRegister ? 'Login here' : 'Register here'}
          </button>
        </p>

        <div className="mt-4 text-center">
          <Link to="/admin/login" className="text-xs text-gray-500 hover:text-gray-300">Go to Admin Portal</Link>
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;