import { Link } from 'react-router-dom';
import { FiArrowRight, FiBookOpen, FiUsers, FiAward, FiCalendar } from 'react-icons/fi';

const Home = () => {
  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 to-gray-900/90 z-10" />
        <img
          src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Campus"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <p className="text-accent-400 font-semibold tracking-widest uppercase mb-4 text-sm">Excellence • Innovation • Leadership</p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Shaping Leaders.<br />Advancing Innovation.
          </h1>
          <p className="text-gray-200 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Empowering students with world-class education, cutting-edge research opportunities, and a culture of excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions" className="px-8 py-3 bg-accent-500 hover:bg-accent-600 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl">
              Apply Now
            </Link>
            <Link to="/courses" className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg backdrop-blur-sm border border-white/30 transition-all">
              Explore Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary-600 dark:text-primary-400">5000+</div>
            <div className="text-gray-600 dark:text-gray-400 mt-1">Students</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary-600 dark:text-primary-400">200+</div>
            <div className="text-gray-600 dark:text-gray-400 mt-1">Faculty</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary-600 dark:text-primary-400">50+</div>
            <div className="text-gray-600 dark:text-gray-400 mt-1">Courses</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary-600 dark:text-primary-400">95%</div>
            <div className="text-gray-600 dark:text-gray-400 mt-1">Placement Rate</div>
          </div>
        </div>
      </section>

      {/* Principal Message */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gray-200 dark:bg-gray-800">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Principal"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-accent-500 font-semibold tracking-wider uppercase mb-2 text-sm">Principal's Message</p>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Welcome to Gandhi Engineering  College</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
              Our institution is committed to academic excellence, innovation, and holistic student development. We aim to prepare students with knowledge, skills, and values needed to succeed in their careers and contribute positively to society.
            </p>
            <p className="text-gray-900 dark:text-white font-semibold">Prof. (Dr.) A. Baradeswaran</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Principal</p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 transition-colors">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Vision</h3>
            <p className="text-gray-700 dark:text-gray-300">To become a leading institution providing quality education and innovation-driven research that transforms lives and communities.</p>
          </div>
          <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 transition-colors">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Mission</h3>
            <p className="text-gray-700 dark:text-gray-300">To empower students through knowledge, skills, research, and ethical values that prepare them for global challenges.</p>
          </div>
        </div>
      </section>

      {/* Campus Highlights */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Campus Highlights</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: <FiBookOpen size={32} />, title: 'Modern Campus', desc: 'State-of-the-art infrastructure and classrooms.' },
            { icon: <FiUsers size={32} />, title: 'Smart Library', desc: 'Thousands of books and digital resources.' },
            { icon: <FiAward size={32} />, title: 'Computer Labs', desc: 'Advanced labs with modern technology.' },
            { icon: <FiCalendar size={32} />, title: 'Sports Facilities', desc: 'Indoor and outdoor sports activities.' },
          ].map((item, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 text-center transition-colors hover:shadow-md">
              <div className="text-primary-600 dark:text-primary-400 mb-4 flex justify-center">{item.icon}</div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Notices */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">Latest Notices</h2>
          <div className="space-y-4">
            {[
              'Admissions Open for 2026',
              'Semester Examination Schedule Released',
              'Annual Cultural Fest Registration Started',
            ].map((notice, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 p-5 rounded-lg border-l-4 border-primary-500 shadow-sm flex items-center justify-between transition-colors">
                <span className="text-gray-800 dark:text-gray-200 font-medium">{notice}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">New</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">Upcoming Events</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Annual Cultural Fest', date: '15 March 2027' },
            { title: 'National Hackathon', date: '20 April 2027' },
            { title: 'Placement Drive', date: '10 May 2027' },
          ].map((event, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">{event.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{event.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">Campus Gallery</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
            ].map((src, i) => (
              <div key={i} className="rounded-xl overflow-hidden aspect-[4/3]">
                <img src={src} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/gallery" className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-semibold hover:underline">
              View All <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;