import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedLayout, RedirectIfAuthed, RootRedirect } from './components/RouteGuards.jsx'
import LoginPage from './pages/LoginPage.jsx'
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
      <Route path="/login" element={<RedirectIfAuthed><LoginPage /></RedirectIfAuthed>} />
      <Route path="/forgot-password" element={<Navigate to="/login" replace />} />
      <Route path="/reset-password" element={<Navigate to="/login" replace />} />

      <Route element={<ProtectedLayout />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/educational-tips" element={<EducationalTipsPage />} />
        <Route path="/invoices" element={<InvoicesPage />} />
        <Route path="/profile" element={<ProfilePage />} />

        <Route path="/overview" element={<OverviewPage />} />
        <Route path="/participants" element={<ParticipantsPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/configuration" element={<ConfigurationPage />} />
      </Route>

      <Route path="*" element={<RootRedirect />} />
    </Routes>
  )
}

export default App
