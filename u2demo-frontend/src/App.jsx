import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx'
import ResetPasswordPage from './pages/ResetPasswordPage.jsx'
import HomePage from './pages/HomePage.jsx'
import EducationalTipsPage from './pages/EducationalTipsPage.jsx'
import InvoicesPage from './pages/InvoicesPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import OverviewPage from './pages/OverviewPage.jsx'
import ParticipantsPage from './pages/ParticipantsPage.jsx'
import DocumentsPage from './pages/DocumentsPage.jsx'
import ConfigurationPage from './pages/ConfigurationPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      <Route element={<AppLayout />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/educational-tips" element={<EducationalTipsPage />} />
        <Route path="/invoices" element={<InvoicesPage />} />
        <Route path="/profile" element={<ProfilePage />} />

        <Route path="/overview" element={<OverviewPage />} />
        <Route path="/participants" element={<ParticipantsPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/configuration" element={<ConfigurationPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
