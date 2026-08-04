import { FiBookOpen, FiClipboard, FiCalendar, FiDownload } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const StudentCorner = () => {
  const resources = [
    { title: 'Study Materials', desc: 'Access notes, PDFs, and lecture resources.', icon: <FiBookOpen size={28} />, link: '#' },
    { title: 'Examination Results', desc: 'Check semester and annual examination results.', icon: <FiClipboard size={28} />, link: '#' },
    { title: 'Class Timetables', desc: 'View updated class schedules.', icon: <FiCalendar size={28} />, link: '#' },
    { title: 'Downloads', desc: 'Download forms, notices, and documents.', icon: <FiDownload size={28} />, link: '#' },
  ];

  const notices = [
    { text: 'Mid-Semester Examination starts from 15 March.', tag: 'EXAMS' },
    { text: 'Scholarship applications open until 30 March.', tag: 'FINANCE' },
    { text: 'Annual sports registration now available.', tag: 'SPORTS' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <section className="py-20 bg-gray-900 text-white text-center">
        <p className="text-accent-400 font-semibold tracking-widest uppercase mb-4 text-sm">For Students</p>
        <h1 className="text-4xl font-bold mb-4">Student Corner</h1>
        <p className="text-gray-300">Academic resources and student services in one place.</p>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {resources.map((item, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors hover:shadow-md">
              <div className="w-12 h-12 rounded-full bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 mb-4">
                {item.icon}
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{item.desc}</p>
              <Link to={item.link} className="text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline">View →</Link>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-primary-600 dark:text-primary-400 font-semibold tracking-widest uppercase mb-2 text-sm">Stay Informed</p>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Student Notices</h2>
          </div>
          <div className="space-y-4">
            {notices.map((notice, i) => (
              <div key={i} className="flex items-center justify-between bg-white dark:bg-gray-800 p-5 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors">
                <span className="text-gray-800 dark:text-gray-200">{notice.text}</span>
                <span className="px-3 py-1 text-xs font-semibold rounded-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300">
                  {notice.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentCorner;