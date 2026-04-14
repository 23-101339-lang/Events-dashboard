import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { DashboardLayout } from '../components/DashboardLayout'
import BookingsPage from '../pages/BookingsPage'
import CategoriesPage from '../pages/CategoriesPage'
import { DashboardPage } from '../pages/DashboardPage'
import EventsPage from '../pages/EventsPage'
import FeedbackReviewsPage from '../pages/FeedbackReviewsPage'
import { LoginPage } from '../pages/LoginPage'
import { SiteContentPage } from '../pages/SiteContentPage'
import SupportMessagesPage from '../pages/SupportMessagesPage'
import UsersPage from '../pages/UsersPage'

function ProtectedLayout({ isAuthenticated, onLogout }) {
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <DashboardLayout onLogout={onLogout} />
}

export function AppRoutes({ isAuthenticated, onLogin, onLogout }) {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/" replace /> : <LoginPage onLogin={onLogin} />
        }
      />
      <Route element={<ProtectedLayout isAuthenticated={isAuthenticated} onLogout={onLogout} />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/bookings" element={<BookingsPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/support-messages" element={<SupportMessagesPage />} />
        <Route path="/feedback-reviews" element={<FeedbackReviewsPage />} />
        <Route path="/site-content" element={<SiteContentPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
