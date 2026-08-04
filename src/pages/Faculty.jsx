import { useEffect, useState } from 'react';
import api from '../api/axios';
import { FiMail, FiPhone } from 'react-icons/fi';

const Faculty = () => {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/faculty').then(res => {
      setFaculty(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const fallback = [
    { name: 'Dr. Rajesh Kumar', designation: 'Professor', department: 'Computer Science', qualification: 'Ph.D. in AI', experience: '15 Years', email: 'rajesh@xyz.edu', phone: '+91 9876543201' },
    { name: 'Dr. Priya Sharma', designation: 'Associate Professor', department: 'AI & ML', qualification: 'Ph.D. in ML', experience: '10 Years', email: 'priya@xyz.edu', phone: '+91 9876543202' },
    { name: 'Prof. Amit Patel', designation: 'Assistant Professor', department: 'Electronics', qualification: 'M.Tech', experience: '8 Years', email: 'amit@xyz.edu', phone: '+91 9876543203' },
    { name: 'Dr. Sunita Rao', designation: 'Professor', department: 'Mechanical', qualification: 'Ph.D.', experience: '20 Years', email: 'sunita@xyz.edu', phone: '+91 9876543204' },
  ];

  const data = faculty.length > 0 ? faculty : fallback;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <section className="py-20 bg-gray-900 text-white text-center">
        <p className="text-accent-400 font-semibold tracking-widest uppercase mb-4 text-sm">Our Team</p>
        <h1 className="text-4xl font-bold mb-4">Faculty Members</h1>
        <p className="text-gray-300">Dedicated educators shaping the future.</p>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4">
        {loading ? (
          <div className="text-center text-gray-600 dark:text-gray-400">Loading faculty...</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.map((f, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors hover:shadow-lg">
                <div className="h-48 bg-gray-200 dark:bg-gray-700">
                  <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(f.name)}&background=2563eb&color=fff&size=256`}
                    alt={f.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">{f.name}</h3>
                  <p className="text-primary-600 dark:text-primary-400 text-sm font-medium mb-2">{f.designation}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{f.department}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{f.qualification} • {f.experience}</p>
                  <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <FiMail size={14} /> <span className="truncate">{f.email}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Faculty;