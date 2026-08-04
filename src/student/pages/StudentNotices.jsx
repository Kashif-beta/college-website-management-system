import { useEffect, useState } from 'react';
import api from '../../api/axios';

const StudentNotices = () => {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    api.get('/notices').then(res => setNotices(res.data)).catch(() => {});
  }, []);

  const categoryColors = {
    General: 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300',
    Exam: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300',
    Finance: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
    Sports: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
    Admission: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notices</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Stay updated with college announcements</p>
      </div>

      <div className="space-y-4">
        {notices.length === 0 && (
          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700 text-center text-gray-500 dark:text-gray-400">
            No notices available.
          </div>
        )}
        {notices.map((notice) => (
          <div key={notice._id} className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">{notice.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{notice.description}</p>
              </div>
              <span className={`px-3 py-1 text-xs font-semibold rounded-full ${categoryColors[notice.category] || categoryColors.General}`}>
                {notice.category}
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-3">{new Date(notice.createdAt).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentNotices;