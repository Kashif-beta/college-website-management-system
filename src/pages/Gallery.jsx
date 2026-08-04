import { useState, useEffect } from 'react';
import api from '../api/axios';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    api.get('/gallery').then(res => setImages(res.data)).catch(() => {});
  }, []);

  const fallback = [
    { _id: '1', title: 'College Campus', category: 'Campus', imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80' },
    { _id: '2', title: 'Annual Fest', category: 'Events', imageUrl: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=600&q=80' },
    { _id: '3', title: 'Sports Meet', category: 'Sports', imageUrl: 'https://images.unsplash.com/photo-1461896836934- voices?auto=format&fit=crop&w=600&q=80' },
  ];

  const data = images.length > 0 ? images : fallback;
  const filtered = filter === 'All' ? data : data.filter(img => img.category === filter);
  const categories = ['All', 'Events', 'Campus', 'Sports'];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <section className="py-20 bg-gray-900 text-white text-center">
        <p className="text-accent-400 font-semibold tracking-widest uppercase mb-4 text-sm">Life On Campus</p>
        <h1 className="text-4xl font-bold mb-4">Campus Gallery</h1>
        <p className="text-gray-300">Explore campus life, events, and achievements.</p>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4">
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${filter === cat ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {filtered.map(img => (
            <div key={img._id} className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 transition-colors">
              <div className="aspect-[4/3]">
                <img src={img.imageUrl} alt={img.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">{img.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{img.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Gallery;