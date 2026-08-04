import { Routes, Route } from 'react-router-dom';
import GlobalEffects from './components/GlobalEffects';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Admissions from './pages/Admissions';
import Faculty from './pages/Faculty';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import StudentCorner from './pages/StudentCorner';

// Admin
import AdminLayout from './admin/components/AdminLayout';
import AdminLogin from './admin/pages/Login';
import Dashboard from './admin/pages/Dashboard';
import AdminCourses from './admin/pages/AdminCourses';
import AdminFaculty from './admin/pages/AdminFaculty';
import AdminNotices from './admin/pages/AdminNotices';
import AdminGallery from './admin/pages/AdminGallery';
import AdminAdmissions from './admin/pages/AdminAdmissions';
import AdminStudents from './admin/pages/AdminStudents';
import ProtectedRoute from './admin/components/ProtectedRoute';

// Student
import StudentLogin from './student/pages/StudentLogin';
import StudentLayout from './student/components/StudentLayout';
import StudentDashboard from './student/pages/StudentDashboard';
import StudentNotices from './student/pages/StudentNotices';
import StudentResults from './student/pages/StudentResults';
import MyApplications from './student/pages/MyApplications';
import StudentProfile from './student/pages/StudentProfile';
import StudentProtectedRoute from './student/components/StudentProtectedRoute';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/*" element={
         <>
    <GlobalEffects />
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-500">
          <Navbar />
          <div className="page-transition">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/admissions" element={<Admissions />} />
              <Route path="/faculty" element={<Faculty />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/student-corner" element={<StudentCorner />} />
            </Routes>
          </div>
          <Footer />
        </div>
         </>
      } />

      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/*" element={
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      }>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="courses" element={<AdminCourses />} />
        <Route path="faculty" element={<AdminFaculty />} />
        <Route path="notices" element={<AdminNotices />} />
        <Route path="gallery" element={<AdminGallery />} />
        <Route path="admissions" element={<AdminAdmissions />} />
        <Route path="students" element={<AdminStudents />} />
      </Route>

      {/* Student Routes */}
      <Route path="/student/login" element={<StudentLogin />} />
      <Route path="/student/*" element={
        <StudentProtectedRoute>
          <StudentLayout />
        </StudentProtectedRoute>
      }>
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="notices" element={<StudentNotices />} />
        <Route path="results" element={<StudentResults />} />
        <Route path="my-applications" element={<MyApplications />} />
        <Route path="profile" element={<StudentProfile />} />
      </Route>
    </Routes>
  );
}

export default App;