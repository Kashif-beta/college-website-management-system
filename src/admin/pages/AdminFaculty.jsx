import { useEffect, useState } from 'react';
import api from '../../api/axios';

const AdminFaculty = () => {
  const [faculty, setFaculty] = useState([]);
  const [form, setForm] = useState({ name: '', designation: '', department: '', qualification: '', experience: '', email: '', phone: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchFaculty(); }, []);

  const fetchFaculty = async () => {
    const res = await api.get('/faculty');
    setFaculty(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/faculty/${editingId}`, form);
    } else {
      await api.post('/faculty', form);
    }
    setForm({ name: '', designation: '', department: '', qualification: '', experience: '', email: '', phone: '' });
    setEditingId(null);
    fetchFaculty();
  };

  const handleEdit = (f) => {
    setForm({ name: f.name, designation: f.designation, department: f.department, qualification: f.qualification || '', experience: f.experience || '', email: f.email || '', phone: f.phone || '' });
    setEditingId(f._id);
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this faculty member?')) {
      await api.delete(`/faculty/${id}`);
      fetchFaculty();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Faculty Management</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Manage faculty members and their details</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 grid md:grid-cols-2 gap-4 transition-colors">
        <input placeholder="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <input placeholder="Designation" value={form.designation} onChange={e => setForm({...form, designation: e.target.value})} required className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <input placeholder="Department" value={form.department} onChange={e => setForm({...form, department: e.target.value})} required className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <input placeholder="Qualification" value={form.qualification} onChange={e => setForm({...form, qualification: e.target.value})} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <input placeholder="Experience" value={form.experience} onChange={e => setForm({...form, experience: e.target.value})} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <div className="md:col-span-2">
          <button type="submit" className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors">{editingId ? 'Update Faculty' : 'Add Faculty'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', designation: '', department: '', qualification: '', experience: '', email: '', phone: '' }); }} className="ml-3 px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-colors">Cancel</button>}
        </div>
      </form>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
        <table className="w-full text-left">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="px-6 py-3 text-sm font-medium">Name</th>
              <th className="px-6 py-3 text-sm font-medium">Designation</th>
              <th className="px-6 py-3 text-sm font-medium">Department</th>
              <th className="px-6 py-3 text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {faculty.map(f => (
              <tr key={f._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{f.name}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{f.designation}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{f.department}</td>
                <td className="px-6 py-4 space-x-2">
                  <button onClick={() => handleEdit(f)} className="px-3 py-1 text-sm bg-amber-500 hover:bg-amber-600 text-white rounded-md transition-colors">Edit</button>
                  <button onClick={() => handleDelete(f._id)} className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminFaculty;