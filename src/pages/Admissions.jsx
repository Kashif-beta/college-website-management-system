import { useState } from 'react';
import api from '../api/axios';
import { FiCheckCircle } from 'react-icons/fi';

const Admissions = () => {
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', dob: '', gender: '', address: '',
    course: '', qualification: '', percentage: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admissions', form);
      setSubmitted(true);
      setForm({ fullName: '', email: '', phone: '', dob: '', gender: '', address: '', course: '', qualification: '', percentage: '' });
    } catch (err) {
      alert('Error submitting application. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <section className="py-20 bg-gray-900 text-white text-center">
        <p className="text-accent-400 font-semibold tracking-widest uppercase mb-4 text-sm">Applications Open</p>
        <h1 className="text-4xl font-bold mb-4">Admissions 2027</h1>
        <p className="text-gray-300">Begin your journey towards academic excellence.</p>
      </section>

      {/* Process */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <p className="text-primary-600 dark:text-primary-400 font-semibold tracking-widest uppercase mb-2 text-sm">How It Works</p>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Admission Process</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Registration', desc: 'Create your applicant profile online.' },
              { step: '02', title: 'Document Upload', desc: 'Submit academic and identity records.' },
              { step: '03', title: 'Verification', desc: 'Our admissions team reviews your application.' },
              { step: '04', title: 'Confirmation', desc: 'Receive your official offer of admission.' },
            ].map((item, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
                <div className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">{item.step}</div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-primary-600 dark:text-primary-400 font-semibold tracking-widest uppercase mb-2 text-sm">Requirements</p>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Eligibility Criteria</h2>
          <ul className="space-y-4">
            {[
              '10+2 from a recognized board',
              'Minimum qualifying marks as per course requirements',
              'Valid entrance examination score (if applicable)',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                <div className="mt-1 w-5 h-5 rounded-full border-2 border-primary-500 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 max-w-2xl mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-primary-600 dark:text-primary-400 font-semibold tracking-widest uppercase mb-2 text-sm">Ready To Begin</p>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Apply Now</h2>
        </div>

        {submitted ? (
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-8 text-center">
            <FiCheckCircle className="mx-auto text-green-600 dark:text-green-400 mb-4" size={48} />
            <h3 className="text-xl font-bold text-green-800 dark:text-green-300 mb-2">Application Submitted!</h3>
            <p className="text-green-700 dark:text-green-400">We will review your application and contact you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700 space-y-4 transition-colors">
            <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full Name" required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email Address" required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
            <input name="dob" type="date" value={form.dob} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
            <select name="gender" value={form.gender} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <textarea name="address" value={form.address} onChange={handleChange} placeholder="Address" rows={3} required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
            <select name="course" value={form.course} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="">Select Course</option>
              <option value="B.Tech AI">B.Tech AI</option>
              <option value="B.Tech AI & ML">B.Tech AI & ML</option>
              <option value="M.Tech Data Science">M.Tech Data Science</option>
              <option value="MBA">MBA</option>
              <option value="BCA">BCA</option>
              <option value="BBA">BBA</option>
            </select>
            <input name="qualification" value={form.qualification} onChange={handleChange} placeholder="Highest Qualification" required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
            <input name="percentage" value={form.percentage} onChange={handleChange} placeholder="Percentage / CGPA" required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
            <button type="submit" className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors">Submit Application</button>
          </form>
        )}
      </section>
    </div>
  );
};

export default Admissions;