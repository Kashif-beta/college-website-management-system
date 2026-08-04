import { useEffect, useState } from 'react';
import api from '../../api/axios';

const AdminStudents = () => {
  const [admissions, setAdmissions] = useState([]);

  useEffect(() => {
    api.get('/admissions').then(res => setAdmissions(res.data)).catch(() => {});
  }, []);

  const approvedStudents = admissions.filter(a => a.status === 'Approved');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Student Management</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">View all approved students</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
        <table className="w-full text-left">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="px-6 py-3 text-sm font-medium">Name</th>
              <th className="px-6 py-3 text-sm font-medium">Email</th>
              <th className="px-6 py-3 text-sm font-medium">Phone</th>
              <th className="px-6 py-3 text-sm font-medium">Course</th>
              <th className="px-6 py-3 text-sm font-medium">Applied On</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {approvedStudents.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">No approved students yet.</td>
              </tr>
            )}
            {approvedStudents.map(s => (
              <tr key={s._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{s.fullName}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{s.email}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{s.phone}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{s.course}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{new Date(s.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminStudents;