import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppShell, ChatbotWidget, Footer, Navbar, ProtectedRoute } from './components/Shared';
import { HomePage, LoginPage, RegisterPage } from './pages/PublicPages';
import { DashboardPage, ProjectsPage, RecommendationsPage, ProjectDetailsPage, SavedPage, ProfilePage } from './pages/AppPages';
import { AssistantPage } from './pages/AssistantPage';
import { AdminPage } from './pages/AdminPage';
import './styles.css';
import './redesign.css';

function NotFound() {
  return <div className="not-found"><span>404</span><h1>This page wandered off.</h1><p>Let’s get you back to project ideas.</p><a className="btn btn-primary-soft" href="/">Go home</a></div>;
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/register" element={<RegisterPage/>}/>
          <Route path="/assistant" element={<><Navbar/><AssistantPage/><Footer/></>}/>
          <Route path="/projects" element={<><Navbar/><ProjectsPage/><Footer/></>}/>
          <Route path="/projects/:id" element={<><Navbar/><ProjectDetailsPage/><Footer/></>}/>
          <Route element={<ProtectedRoute/>}>
            <Route element={<AppShell/>}>
              <Route path="/dashboard" element={<DashboardPage/>}/>
              <Route path="/recommendations" element={<RecommendationsPage/>}/>
              <Route path="/saved" element={<SavedPage/>}/>
              <Route path="/profile" element={<ProfilePage/>}/>
              <Route element={<ProtectedRoute admin/>}>
                <Route path="/admin" element={<AdminPage/>}/>
              </Route>
            </Route>
          </Route>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
        <ChatbotWidget/>
      </AuthProvider>
    </BrowserRouter>
  );
}
