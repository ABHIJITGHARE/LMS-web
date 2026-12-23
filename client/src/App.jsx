import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

import HomePage         from './pages/HomePage';
import CoursesPage      from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import LearnPage        from './pages/LearnPage';
import QuizPage         from './pages/QuizPage';
import DashboardPage    from './pages/DashboardPage';
import CertificatesPage from './pages/CertificatesPage';
import ProfilePage      from './pages/ProfilePage';
import LoginPage        from './pages/LoginPage';
import RegisterPage     from './pages/RegisterPage';
import NotFoundPage     from './pages/NotFoundPage';

import AdminDashboard   from './pages/admin/AdminDashboard';
import AdminCourses     from './pages/admin/AdminCourses';
import AdminStudents    from './pages/admin/AdminStudents';
import AdminCourseEdit  from './pages/admin/AdminCourseEdit';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="app-root">
          <Navbar />
          <main className="main">
            <Routes>
              <Route path="/"                   element={<HomePage />} />
              <Route path="/courses"            element={<CoursesPage />} />
              <Route path="/courses/:id"        element={<CourseDetailPage />} />
              <Route path="/login"              element={<LoginPage />} />
              <Route path="/register"           element={<RegisterPage />} />

              <Route element={<PrivateRoute />}>
                <Route path="/dashboard"          element={<DashboardPage />} />
                <Route path="/learn/:courseId"    element={<LearnPage />} />
                <Route path="/quiz/:quizId"       element={<QuizPage />} />
                <Route path="/certificates"       element={<CertificatesPage />} />
                <Route path="/profile"            element={<ProfilePage />} />
              </Route>

              <Route element={<AdminRoute />}>
                <Route path="/admin"              element={<AdminDashboard />} />
                <Route path="/admin/courses"      element={<AdminCourses />} />
                <Route path="/admin/courses/:id"  element={<AdminCourseEdit />} />
                <Route path="/admin/students"     element={<AdminStudents />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
