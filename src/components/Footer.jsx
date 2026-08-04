import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Gandhi Engineering College</h3>
            <p className="text-sm text-gray-400">Empowering students through education and innovation since 2006.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-accent-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-accent-400 transition-colors">About</Link></li>
              <li><Link to="/courses" className="hover:text-accent-400 transition-colors">Courses</Link></li>
              <li><Link to="/admissions" className="hover:text-accent-400 transition-colors">Admissions</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/faculty" className="hover:text-accent-400 transition-colors">Faculty</Link></li>
              <li><Link to="/gallery" className="hover:text-accent-400 transition-colors">Gallery</Link></li>
              <li><Link to="/student-corner" className="hover:text-accent-400 transition-colors">Student Corner</Link></li>
              <li><Link to="/contact" className="hover:text-accent-400 transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><FiMapPin /> Bhubaneswar, Odisha, India</li>
              <li className="flex items-center gap-2"><FiPhone /> +91 8599009900</li>
              <li className="flex items-center gap-2"><FiMail /> info@gec.edu.in</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Gandhi Engineering College. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;