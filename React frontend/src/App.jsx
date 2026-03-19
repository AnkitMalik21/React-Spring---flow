import React from 'react'
import { BrowserRouter,Routes, Route,Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ProtectedRoutes,AdminRoutes } from './components/ProtectedRoutes'
import Navbar from "./components/Navbar";
import {HomePage, UnauthorizedPage} from "./pages/HomePage";
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from "./pages/AdminDashboard";


//Redirect logged-in users away from login/register pages

const PublicRoute = ({children}) => {
  const {user,loading} = useAuth();
  if (loading) return <div style={{minHeight: '100vh', background:'#0f1117'}}/>
  if (user) return <Navigate to='/dashboard' replace />;
  return children;
}

const AppRoutes = () => (
  <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<HomePage/>} />
      <Route path='/unauthorized' element={<UnauthorizedPage />} />

      {/* Public routes (redirect to dashboard if already logged in)*/}
      <Route path='/login' element={<PublicRoute><LoginPage    /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />

      {/* Protected: any authenticated user */}
      <Route path="/dashboard" element={
        <ProtectedRoutes><UserDashboard /></ProtectedRoutes>
      } />

      {/* Admin only */}
      <Route path="/admin" element={
        <AdminRoutes><AdminDashboard /></AdminRoutes>
      } />

      {/* Catch-all → home */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  </>
);

// Global styles
const globalStyle = document.createElement('style');
globalStyle.textContent = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
         background: #0f1117; }
  input, select { box-sizing: border-box; width: 100%; }
  a:hover { opacity: 0.85; }
  button:hover { opacity: 0.9; }
  pre { white-space: pre-wrap; word-break: break-all; }
`;
document.head.appendChild(globalStyle);

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  </BrowserRouter>
);

export default App