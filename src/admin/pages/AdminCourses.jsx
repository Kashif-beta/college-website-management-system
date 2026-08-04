import { useEffect, useState } from 'react';
import api from '../../api/axios';

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ name: '', duration: '', eligibility: '', type: 'UG', description: '', department: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchCourses(); }, []);

  const fetchCourses = async () => {
    const res = await api.get('/courses');
    setCourses(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/courses/${editingId}`, form);
    } else {
      await api.post('/courses', form);
    }
    setForm({ name: '', duration: '', eligibility: '', type: 'UG', description: '', department: '' });
    setEditingId(null);
    fetchCourses();
  };

  const handleEdit = (course) => {
    setForm({ name: course.name, duration: course.duration, eligibility: course.eligibility, type: course.type, description: course.description || '', department: course.department || '' });
    setEditingId(course._id);
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this course?')) {
      await api.delete(`/courses/${id}`);
      fetchCourses();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Course Directory</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Manage college courses and programs</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 grid md:grid-cols-2 gap-4 transition-colors">
        <input placeholder="Course Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <input placeholder="Duration" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} required className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <input placeholder="Eligibility" value={form.eligibility} onChange={e => setForm({...form, eligibility: e.target.value})} required className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="UG">UG</option>
          <option value="PG">PG</option>
        </select>
        <div className="md:col-span-2">
          <button type="submit" className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors">{editingId ? 'Update Course' : 'Add Course'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', duration: '', eligibility: '', type: 'UG', description: '', department: '' }); }} className="ml-3 px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-colors">Cancel</button>}
        </div>
      </form>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
        <table className="w-full text-left">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="px-6 py-3 text-sm font-medium">Name</th>
              <th className="px-6 py-3 text-sm font-medium">Duration</th>
              <th className="px-6 py-3 text-sm font-medium">Eligibility</th>
              <th className="px-6 py-3 text-sm font-medium">Type</th>
              <th className="px-6 py-3 text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {courses.map(course => (
              <tr key={course._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{course.name}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{course.duration}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{course.eligibility}</td>
                <td className="px-6 py-4"><span className="px-2 py-1 text-xs rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">{course.type}</span></td>
                <td className="px-6 py-4 space-x-2">
                  <button onClick={() => handleEdit(course)} className="px-3 py-1 text-sm bg-amber-500 hover:bg-amber-600 text-white rounded-md transition-colors">Edit</button>
                  <button onClick={() => handleDelete(course._id)} className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCourses;