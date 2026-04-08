import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import LandingPage from './pages/Home/LandingPage'; 
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import CandidateHome from './pages/Candidate/CandidateHome'; 
import RecruiterHome from './pages/Recruiter/RecruiterHome'; 
import ForgotPasswordPage from './pages/Auth/ForgotPasswordPage';
import VerifyOTPPage from './pages/Auth/VerifyOTPPage';
import ResetPasswordPage from './pages/Auth/ResetPasswordPage';
import VerifyEmailPage from './pages/Auth/VerifyEmailPage';
import UserSettingsPage from './pages/Auth/UserSettingsPage';
import AdminDashboard from './pages/Admin/AdminDashboard';

// BỔ SUNG IMPORT PROTECTED ROUTE
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        {/* CÁC TRANG CÔNG KHAI */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/dang-nhap" element={<LoginPage />} />
        <Route path="/dang-ky" element={<RegisterPage />} />
        <Route path="/quen-mat-khau" element={<ForgotPasswordPage />} />
        <Route path="/xac-nhan-otp" element={<VerifyOTPPage />} />
        <Route path="/dat-lai-mat-khau" element={<ResetPasswordPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/cai-dat-tai-khoan" element={<UserSettingsPage />} />
        
        {/* CÁC TRANG YÊU CẦU BẢO MẬT (ĐÃ ĐĂNG NHẬP) */}
        <Route 
          path="/candidate-home" 
          element={
            <ProtectedRoute allowedRoles={['candidate']}>
              <CandidateHome />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/recruiter-home" 
          element={
            <ProtectedRoute allowedRoles={['recruiter']}>
              <RecruiterHome />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/admin" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;