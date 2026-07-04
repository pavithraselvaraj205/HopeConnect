import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Route Guards
import ProtectedRoute from './components/route/ProtectedRoute';
import PublicOnlyRoute from './components/route/PublicOnlyRoute';

// Shared / Public Pages
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SuccessStoriesPage from './pages/SuccessStoriesPage';
import NotFoundPage from './pages/NotFoundPage';

// Dashboard & Shared Authed Pages
import Dashboard from './pages/Dashboard';
import ProfilePage from './pages/ProfilePage';
import NotificationsPage from './pages/NotificationsPage';

// Beneficiary Pages
import CreateRequest from './pages/beneficiary/CreateRequest';
import BeneficiaryRequestDetails from './pages/beneficiary/RequestDetails';

// Supporter Pages
import BrowseRequests from './pages/supporter/BrowseRequests';
import SupporterRequestDetails from './pages/supporter/RequestDetails';
import ContributionHistory from './pages/supporter/ContributionHistory';

// Admin Pages
import VerifyUsers from './pages/admin/VerifyUsers';
import VerifyRequests from './pages/admin/VerifyRequests';
import Categories from './pages/admin/Categories';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NotificationProvider>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/success-stories" element={<SuccessStoriesPage />} />
              
              <Route element={<PublicOnlyRoute />}>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/notifications" element={<NotificationsPage />} />

                <Route element={<ProtectedRoute allowedRoles={['ROLE_BENEFICIARY']} />}>
                  <Route path="/requests/create" element={<CreateRequest />} />
                  <Route path="/requests/:id" element={<BeneficiaryRequestDetails />} />
                </Route>

                <Route element={<ProtectedRoute allowedRoles={['ROLE_SUPPORTER']} />}>
                  <Route path="/supporter/browse" element={<BrowseRequests />} />
                  <Route path="/supporter/requests/:id" element={<SupporterRequestDetails />} />
                  <Route path="/supporter/history" element={<ContributionHistory />} />
                </Route>

                <Route element={<ProtectedRoute allowedRoles={['ROLE_ADMIN']} />}>
                  <Route path="/admin/users" element={<VerifyUsers />} />
                  <Route path="/admin/requests" element={<VerifyRequests />} />
                  <Route path="/admin/categories" element={<Categories />} />
                  <Route path="/admin/stories" element={<SuccessStoriesPage />} />
                </Route>
              </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
