import { Navigate } from 'react-router-dom';

const StudentProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('studentToken');
  return token ? children : <Navigate to="/student/login" replace />;
};

export default StudentProtectedRoute;