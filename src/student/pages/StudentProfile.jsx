import { useState, useEffect } from 'react';

const StudentProfile = () => {
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const info = localStorage.getItem('studentInfo');
    if (info) setStudent(JSON.parse(info));
  }, []);

  if (!student) return <div className="text-gray-600 dark:text-gray-400">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Profile</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">View your personal information</p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors max-w-2xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-3xl font-bold">
            {student.name?.charAt(0) || 'S'}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{student.name}</h2>
            <p className="text-gray-500 dark:text-gray-400">{student.email}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {[
            { label: 'Roll Number', value: student.rollNo || 'Not assigned' },
            { label: 'Course', value: student.course || 'Not assigned' },
            { label: 'Phone', value: student.phone || 'Not added' },
            { label: 'Email', value: student.email },
          ].map((item, i) => (
            <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">{item.label}</p>
              <p className="text-gray-900 dark:text-white font-medium mt-1">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;