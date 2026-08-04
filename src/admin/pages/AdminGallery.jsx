import { useEffect, useState } from 'react';
import api from '../../api/axios';

const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [form, setForm] = useState({ title: '', imageUrl: '', category: 'Campus' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchImages(); }, []);

  const fetchImages = async () => {
    const res = await api.get('/gallery');
    setImages(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/gallery/${editingId}`, form);
    } else {
      await api.post('/gallery', form);
    }
    setForm({ title: '', imageUrl: '', category: 'Campus' });
    setEditingId(null);
    fetchImages();
  };

  const handleEdit = (img) => {
    setForm({ title: img.title || '', imageUrl: img.imageUrl, category: img.category });
    setEditingId(img._id);
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this image?')) {
      await api.delete(`/gallery/${id}`);
      fetchImages();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gallery Manager</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Manage campus gallery images</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 grid md:grid-cols-3 gap-4 transition-colors">
        <input placeholder="Image Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <input placeholder="Image URL" value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})} required className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="Campus">Campus</option>
          <option value="Events">Events</option>
          <option value="Sports">Sports</option>
        </select>
        <div className="md:col-span-3">
          <button type="submit" className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors">{editingId ? 'Update Image' : 'Add Image'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ title: '', imageUrl: '', category: 'Campus' }); }} className="ml-3 px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-colors">Cancel</button>}
        </div>
      </form>

      <div className="grid md:grid-cols-3 gap-6">
        {images.map(img => (
          <div key={img._id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
            <div className="aspect-video">
              <img src={img.imageUrl} alt={img.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{img.title || 'Untitled'}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{img.category}</p>
              </div>
              <div className="space-x-2">
                <button onClick={() => handleEdit(img)} className="px-3 py-1 text-xs bg-amber-500 hover:bg-amber-600 text-white rounded-md transition-colors">Edit</button>
                <button onClick={() => handleDelete(img._id)} className="px-3 py-1 text-xs bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminGallery;