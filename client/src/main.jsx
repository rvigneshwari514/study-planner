import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import SessionForm from './pages/SessionForm';
import './styles.css';

const Private = ({ children }) => localStorage.getItem('token') ? children : <Navigate to="/login" replace />;

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<AuthPage key="login" />} />
      <Route path="/register" element={<AuthPage key="register" isRegister />} />
      <Route path="/" element={<Private><Dashboard /></Private>} />
      <Route path="/add" element={<Private><SessionForm /></Private>} />
      <Route path="/edit/:id" element={<Private><SessionForm /></Private>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  </BrowserRouter>
);
