import { useState } from 'react';
import { FiAward, FiCalendar, FiTrendingUp, FiFileText } from 'react-icons/fi';

const StudentResults = () => {
  const [selectedSem, setSelectedSem] = useState('All');

  const results = [
    { sem: '1st Semester', subject: 'Mathematics-I', marks: 85, max: 100, grade: 'A', status: 'Pass' },
    { sem: '1st Semester', subject: 'Physics', marks: 78, max: 100, grade: 'B+', status: 'Pass' },
    { sem: '1st Semester', subject: 'Programming in C', marks: 92, max: 100, grade: 'A+', status: 'Pass' },
    { sem: '1st Semester', subject: 'English', marks: 88, max: 100, grade: 'A', status: 'Pass' },
    { sem: '2nd Semester', subject: 'Mathematics-II', marks: 82, max: 100, grade: 'A', status: 'Pass' },
    { sem: '2nd Semester', subject: 'Data Structures', marks: 90, max: 100, grade: 'A+', status: 'Pass' },
    { sem: '2nd Semester', subject: 'Digital Electronics', marks: 75, max: 100, grade: 'B', status: 'Pass' },
    { sem: '2nd Semester', subject: 'OOP with Java', marks: 87, max: 100, grade: 'A', status: 'Pass' },
    { sem: '3rd Semester', subject: 'Database Systems', marks: 89, max: 100, grade: 'A', status: 'Pass' },
    { sem: '3rd Semester', subject: 'Computer Networks', marks: 84, max: 100, grade: 'A', status: 'Pass' },
    { sem: '3rd Semester', subject: 'Operating Systems', marks: 91, max: 100, grade: 'A+', status: 'Pass' },
    { sem: '3rd Semester', subject: 'Web Technology', marks: 95, max: 100, grade: 'A+', status: 'Pass' },
  ];

  const semesters = ['All', '1st Semester', '2nd Semester', '3rd Semester'];
  const filtered = selectedSem === 'All' ? results : results.filter(r => r.sem === selectedSem);

  const avgMarks = filtered.length ? Math.round(filtered.reduce((a, b) => a + b.marks, 0) / filtered.length) : 0;
  const totalSubjects = filtered.length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <FiFileText className="text-emerald-500" /> Academic Results
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">View your semester-wise examination results</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-5 rounded-2xl text-white shadow-lg shadow-emerald-500/25 transition-transform hover:-translate-y-1">
          <div className="flex items-center gap-3 mb-2">
            <FiAward size={24} />
            <span className="text-emerald-100 text-sm font-medium">Average Score</span>
          </div>
          <p className="text-3xl font-bold">{avgMarks}%</p>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-5 rounded-2xl text-white shadow-lg shadow-blue-500/25 transition-transform hover:-translate-y-1">
          <div className="flex items-center gap-3 mb-2">
            <FiCalendar size={24} />
            <span className="text-blue-100 text-sm font-medium">Total Subjects</span>
          </div>
          <p className="text-3xl font-bold">{totalSubjects}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-5 rounded-2xl text-white shadow-lg shadow-purple-500/25 transition-transform hover:-translate-y-1">
          <div className="flex items-center gap-3 mb-2">
            <FiTrendingUp size={24} />
            <span className="text-purple-100 text-sm font-medium">CGPA</span>
          </div>
          <p className="text-3xl font-bold">{(avgMarks / 9.5).toFixed(2)}</p>
        </div>
      </div>

      {/* Semester Filter */}
      <div className="flex flex-wrap gap-2">
        {semesters.map(sem => (
          <button
            key={sem}
            onClick={() => setSelectedSem(sem)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              selectedSem === sem
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/30 scale-105'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            {sem}
          </button>
        ))}
      </div>

      {/* Results Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:shadow-lg">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-100 dark:border-gray-700">
              <th className="px-6 py-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Subject</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Semester</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Marks</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Grade</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {filtered.map((r, i) => (
              <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors group">
                <td className="px-6 py-4 text-gray-900 dark:text-white font-medium group-hover:translate-x-1 transition-transform">{r.subject}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-sm">{r.sem}</td>
                <td className="px-6 py-4 text-gray-900 dark:text-white font-semibold">{r.marks}/{r.max}</td>
                <td className="px-6 py-4"><span className="px-3 py-1 text-xs font-bold rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">{r.grade}</span></td>
                <td className="px-6 py-4"><span className="px-3 py-1 text-xs font-bold rounded-full bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300">{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentResults;