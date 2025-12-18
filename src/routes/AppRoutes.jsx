import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import FeedPage from '../pages/FeedPage';
import ArticlePage from '../pages/ArticlePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ReadingListPage from '../pages/ReadingListPage';
import AdminDashboardPage from '../pages/AdminDashboardPage';
import NotFoundPage from '../pages/NotFoundPage';
import ProtectedRoute from '../components/shared/ProtectedRoute';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/feed" element={<FeedPage />} />
    <Route path="/feed/:id" element={<ArticlePage />} /> 
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />

    <Route
      path="/reading-list"
      element={
        <ProtectedRoute>
          <ReadingListPage />
        </ProtectedRoute>
      }
    />

    <Route
      path="/admin"
      element={
        <ProtectedRoute requireAdmin>
          <AdminDashboardPage />
        </ProtectedRoute>
      }
    />

    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default AppRoutes;
