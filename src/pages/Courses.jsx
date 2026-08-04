import { useEffect, useState } from 'react';
import api from '../api/axios';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/courses').then(res => {
      setCourses(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const fallbackCourses = [
    { name: 'B.Tech Artificial Intelligence', type: 'UG', duration: '4 Years', eligibility: '10+2 PCM' },
    { name: 'B.Tech AI & ML', type: 'UG', duration: '4 Years', eligibility: '10+2 PCM' },
    { name: 'M.Tech Data Science', type: 'PG', duration: '2 Years', eligibility: 'B.Tech' },
    { name: 'MBA', type: 'PG', duration: '2 Years', eligibility: 'Graduation' },
    { name: 'BCA', type: 'UG', duration: '3 Years', eligibility: '10+2' },
    { name: 'BBA', type: 'UG', duration: '3 Years', eligibility: '10+2' },
  ];

  const displayCourses = courses.length > 0 ? courses : fallbackCourses;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <section className="py-20 bg-gray-900 text-white text-center">
        <p className="text-accent-400 font-semibold tracking-widest uppercase mb-4 text-sm">Programs</p>
        <h1 className="text-4xl font-bold mb-4">Courses Offered</h1>
        <p className="text-gray-300 max-w-2xl mx-auto">Explore our Undergraduate and Postgraduate programs.</p>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4">
        {loading ? (
          <div className="text-center text-gray-600 dark:text-gray-400">Loading courses...</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {displayCourses.map((course, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors hover:shadow-md">
                <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 mb-3">
                  {course.type || 'UG'}
                </span>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{course.name}</h3>
                <div className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                  <p><span className="font-semibold text-gray-900 dark:text-white">Duration:</span> {course.duration}</p>
                  <p><span className="font-semibold text-gray-900 dark:text-white">Eligibility:</span> {course.eligibility}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Courses;