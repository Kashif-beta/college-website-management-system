import { useEffect, useState } from 'react';
import api from '../../api/axios';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [studentEmail, setStudentEmail] = useState('');

  useEffect(() => {
    const info = localStorage.getItem('studentInfo');
    if (info) {
      const parsed = JSON.parse(info);
      setStudentEmail(parsed.email);
    }
    api.get('/admissions').then(res => setApplications(res.data)).catch(() => {});
  }, []);

  const myApps = applications.filter(a => a.email === studentEmail);

  const statusColors = {
    Pending: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300',
    Approved: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300',
    Rejected: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Applications</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Track your admission applications</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
        <table className="w-full text-left">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="px-6 py-3 text-sm font-medium">Course</th>
              <th className="px-6 py-3 text-sm font-medium">Qualification</th>
              <th className="px-6 py-3 text-sm font-medium">Percentage</th>
              <th className="px-6 py-3 text-sm font-medium">Status</th>
              <th className="px-6 py-3 text-sm font-medium">Applied On</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {myApps.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                  No applications found. Apply from the Admissions page.
                </td>
              </tr>
            )}
            {myApps.map(app => (
              <tr key={app._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{app.course}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{app.qualification}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{app.percentage}%</td>
                <td className="px-6 py-4"><span className={`px-2 py-1 text-xs rounded-full ${statusColors[app.status]}`}>{app.status}</span></td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{new Date(app.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyApplications;