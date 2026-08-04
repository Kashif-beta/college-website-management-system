import { FiBook, FiCpu, FiZap, FiSettings } from 'react-icons/fi';

const About = () => {
  const departments = [
    { code: 'CS', name: 'Computer Science', desc: 'Modern computing and software development education.', icon: <FiCpu size={24} /> },
    { code: 'AI', name: 'AI & Machine Learning', desc: 'Artificial Intelligence and Data Science programs.', icon: <FiZap size={24} /> },
    { code: 'EC', name: 'Electronics', desc: 'Embedded systems and communication technologies.', icon: <FiSettings size={24} /> },
    { code: 'ME', name: 'Mechanical', desc: 'Engineering design and manufacturing studies.', icon: <FiBook size={24} /> },
  ];

  const infrastructure = [
    { title: 'Smart Classrooms', desc: 'Interactive, tech-enabled learning spaces across every department.' },
    { title: 'Central Library', desc: 'An extensive collection of print, digital and archival resources.' },
    { title: 'Research Laboratories', desc: 'Purpose-built labs supporting faculty and student research.' },
  ];

  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* History */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-accent-400 font-semibold tracking-widest uppercase mb-4 text-sm">Our Story</p>
          <h1 className="text-4xl font-bold mb-6">Our History</h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            XYZ College was established with the vision of providing quality education and creating opportunities for students to excel in academics, research, and professional careers. Over the years, the institution has produced thousands of successful graduates working across various industries.
          </p>
        </div>
      </section>

      {/* Departments */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary-600 dark:text-primary-400 font-semibold tracking-widest uppercase mb-2 text-sm">Schools</p>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Departments</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {departments.map((dept, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors hover:shadow-lg">
              <div className="text-primary-600 dark:text-primary-400 mb-3">{dept.icon}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold mb-1">{dept.code}</p>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">{dept.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{dept.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Infrastructure */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary-600 dark:text-primary-400 font-semibold tracking-widest uppercase mb-2 text-sm">On Campus</p>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Infrastructure</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {infrastructure.map((item, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
                <div className="w-12 h-12 rounded-full bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 mb-4">
                  <span className="font-bold">{i + 1}</span>
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-accent-400 font-semibold tracking-widest uppercase mb-4 text-sm">By The Numbers</p>
          <h2 className="text-3xl font-bold mb-10">Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { num: '5000+', label: 'Students' },
              { num: '200+', label: 'Faculty' },
              { num: '50+', label: 'Courses' },
              { num: '95%', label: 'Placements' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-bold text-white mb-1">{stat.num}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;