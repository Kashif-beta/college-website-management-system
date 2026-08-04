import { useEffect, useState } from 'react';
import api from '../../api/axios';

const AdminAdmissions = () => {
  const [admissions, setAdmissions] = useState([]);

  useEffect(() => { fetchAdmissions(); }, []);

  const fetchAdmissions = async () => {
    const res = await api.get('/admissions');
    setAdmissions(res.data);
  };

  const updateStatus = async (id, status) => {
    await api.put(`/admissions/${id}`, { status });
    fetchAdmissions();
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this admission?')) {
      await api.delete(`/admissions/${id}`);
      fetchAdmissions();
    }
  };

  const statusColors = {
    Pending: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300',
    Approved: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300',
    Rejected: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admission Management</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Review and manage admission applications</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
        <table className="w-full text-left">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="px-6 py-3 text-sm font-medium">Name</th>
              <th className="px-6 py-3 text-sm font-medium">Course</th>
              <th className="px-6 py-3 text-sm font-medium">Qualification</th>
              <th className="px-6 py-3 text-sm font-medium">Percentage</th>
              <th className="px-6 py-3 text-sm font-medium">Status</th>
              <th className="px-6 py-3 text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {admissions.map(a => (
              <tr key={a._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{a.fullName}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{a.course}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{a.qualification}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{a.percentage}%</td>
                <td className="px-6 py-4"><span className={`px-2 py-1 text-xs rounded-full ${statusColors[a.status]}`}>{a.status}</span></td>
                <td className="px-6 py-4 space-x-1">
                  <button onClick={() => updateStatus(a._id, 'Approved')} className="px-2 py-1 text-xs bg-green-500 hover:bg-green-600 text-white rounded transition-colors">Approve</button>
                  <button onClick={() => updateStatus(a._id, 'Rejected')} className="px-2 py-1 text-xs bg-red-500 hover:bg-red-600 text-white rounded transition-colors">Reject</button>
                  <button onClick={() => handleDelete(a._id)} className="px-2 py-1 text-xs bg-gray-500 hover:bg-gray-600 text-white rounded transition-colors">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminAdmissions;