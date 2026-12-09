import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Landing } from './pages/Landing';
import { Login, Signup } from './pages/Auth';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/Dashboard';
import { Websites, AddWebsite } from './pages/Websites';
import { WebsiteDetail } from './pages/WebsiteDetail';
import { Audits } from './pages/Audits';
import { AuditReport } from './pages/AuditReport';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { DashboardLayout } from './layouts/DashboardLayout';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard/onboarding" element={
            <ProtectedRoute><Onboarding /></ProtectedRoute>
          } />

          <Route path="/dashboard" element={
            <ProtectedRoute><DashboardLayout /></ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="websites" element={<Websites />} />
            <Route path="websites/new" element={<AddWebsite />} />
            <Route path="websites/:id" element={<WebsiteDetail />} />
            <Route path="audits" element={<Audits />} />
            <Route path="audits/:id" element={<AuditReport />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
