import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../../api';
import './LoginPage.css';

const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('verifying');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) {
      setStatus('error');
      setMessage('Token không hợp lệ');
      return;
    }

    const verifyEmail = async () => {
      try {
        const response = await api.post('/api/auth/verify-email', { token });
        
        setStatus('success');
        setMessage('Email đã được xác nhận thành công! Đang chuyển hướng...');
        setTimeout(() => navigate('/login'), 3000);
      } catch (error) {
        setStatus('error');
        setMessage(error.response?.data?.detail || error.response?.data?.msg || 'Xác nhận email thất bại');
      }
    };

    verifyEmail();
  }, [searchParams, navigate]);

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Xác nhận Email</h2>
        {status === 'verifying' && (
          <div className="loading">
            <p>Đang xác nhận email của bạn...</p>
          </div>
        )}
        {status === 'success' && (
          <div className="success-message">
            <p>{message}</p>
          </div>
        )}
        {status === 'error' && (
          <div className="error-message">
            <p>{message}</p>
            <button onClick={() => navigate('/dang-nhap')} className="auth-button">
              Quay lại đăng nhập
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmailPage;