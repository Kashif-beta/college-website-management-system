import { useEffect, useState } from 'react';
import api from '../../api/axios';

const AdminNotices = () => {
  const [notices, setNotices] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', category: 'General' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchNotices(); }, []);

  const fetchNotices = async () => {
    const res = await api.get('/notices');
    setNotices(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/notices/${editingId}`, form);
    } else {
      await api.post('/notices', form);
    }
    setForm({ title: '', description: '', category: 'General' });
    setEditingId(null);
    fetchNotices();
  };

  const handleEdit = (n) => {
    setForm({ title: n.title, description: n.description, category: n.category });
    setEditingId(n._id);
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this notice?')) {
      await api.delete(`/notices/${id}`);
      fetchNotices();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notice Board</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Manage college notices and announcements</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 space-y-4 transition-colors">
        <input placeholder="Notice Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <textarea placeholder="Notice Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={3} required className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="General">General</option>
          <option value="Exam">Exam</option>
          <option value="Finance">Finance</option>
          <option value="Sports">Sports</option>
          <option value="Admission">Admission</option>
        </select>
        <div>
          <button type="submit" className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors">{editingId ? 'Update Notice' : 'Add Notice'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ title: '', description: '', category: 'General' }); }} className="ml-3 px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-colors">Cancel</button>}
        </div>
      </form>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
        <table className="w-full text-left">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="px-6 py-3 text-sm font-medium">Title</th>
              <th className="px-6 py-3 text-sm font-medium">Category</th>
              <th className="px-6 py-3 text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {notices.map(n => (
              <tr key={n._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{n.title}</td>
                <td className="px-6 py-4"><span className="px-2 py-1 text-xs rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">{n.category}</span></td>
                <td className="px-6 py-4 space-x-2">
                  <button onClick={() => handleEdit(n)} className="px-3 py-1 text-sm bg-amber-500 hover:bg-amber-600 text-white rounded-md transition-colors">Edit</button>
                  <button onClick={() => handleDelete(n._id)} className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminNotices;