import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, AlertTriangle, ArrowLeft } from 'lucide-react';
import api from '../../api';
import './LoginPage.css';

const UserSettingsPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('password');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Change Password
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Deactivate Account
  const [deactivateConfirm, setDeactivateConfirm] = useState('');

  const validatePasswordForm = () => {
    const newErrors = {};
    if (!currentPassword) newErrors.currentPassword = 'Vui lòng nhập mật khẩu hiện tại';
    if (!newPassword) newErrors.newPassword = 'Vui lòng nhập mật khẩu mới';
    else if (newPassword.length < 8) newErrors.newPassword = 'Mật khẩu mới phải từ 8 ký tự';
    if (newPassword !== confirmPassword) newErrors.confirmPassword = 'Mật khẩu xác nhận không khớp';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!validatePasswordForm()) return;

    setIsSubmitting(true);
    try {
      await api.post('/api/auth/change-password', {
        current_password: currentPassword,
        new_password: newPassword
      });
      alert('Mật khẩu đã được thay đổi thành công!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      setErrors({ server: error.response?.data?.detail || 'Đổi mật khẩu thất bại' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeactivateAccount = async () => {
    if (deactivateConfirm !== 'XÁC NHẬN XÓA') {
      setErrors({ deactivate: 'Vui lòng nhập đúng cụm từ xác nhận' });
      return;
    }

    if (!window.confirm('Bạn có chắc chắn muốn xóa tài khoản? Hành động này không thể hoàn tác.')) {
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post('/api/auth/deactivate-account');
      alert('Tài khoản đã được xóa. Bạn sẽ được đăng xuất.');
      localStorage.clear();
      navigate('/dang-nhap');
    } catch (error) {
      setErrors({ deactivate: error.response?.data?.detail || 'Xóa tài khoản thất bại' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendVerification = async () => {
    try {
      await api.post('/api/auth/resend-verification');
      alert('Email xác nhận đã được gửi lại!');
    } catch (error) {
      setErrors({ resend: error.response?.data?.detail || 'Gửi email thất bại' });
    }
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-branding-panel" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #0d9488 100%)' }}>
        <div className="branding-content">
          <h2>Cài đặt tài khoản</h2>
          <p>Quản lý thông tin bảo mật và tài khoản của bạn</p>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-container">
          <button onClick={() => navigate(-1)} className="btn-back-home" style={{ marginBottom: '20px' }}>
            <ArrowLeft size={18} /> Quay lại
          </button>

          <div className="settings-tabs">
            <button
              className={`tab-button ${activeTab === 'password' ? 'active' : ''}`}
              onClick={() => setActiveTab('password')}
            >
              Đổi mật khẩu
            </button>
            <button
              className={`tab-button ${activeTab === 'account' ? 'active' : ''}`}
              onClick={() => setActiveTab('account')}
            >
              Quản lý tài khoản
            </button>
          </div>

          {activeTab === 'password' && (
            <div className="settings-content">
              <h3>Thay đổi mật khẩu</h3>
              {errors.server && (
                <div className="error-message" style={{ marginBottom: '20px' }}>
                  {errors.server}
                </div>
              )}

              <form onSubmit={handleChangePassword}>
                <div className="form-group">
                  <label className="label">Mật khẩu hiện tại</label>
                  <div className="input-wrapper">
                    <input
                      type={showCurrentPassword ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="input-field"
                      placeholder="Nhập mật khẩu hiện tại"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="btn-icon-right"
                    >
                      {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {errors.currentPassword && <div className="error-text">{errors.currentPassword}</div>}
                </div>

                <div className="form-group">
                  <label className="label">Mật khẩu mới</label>
                  <div className="input-wrapper">
                    <input
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="input-field"
                      placeholder="Nhập mật khẩu mới"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="btn-icon-right"
                    >
                      {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {errors.newPassword && <div className="error-text">{errors.newPassword}</div>}
                </div>

                <div className="form-group">
                  <label className="label">Xác nhận mật khẩu mới</label>
                  <div className="input-wrapper">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="input-field"
                      placeholder="Nhập lại mật khẩu mới"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="btn-icon-right"
                    >
                      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {errors.confirmPassword && <div className="error-text">{errors.confirmPassword}</div>}
                </div>

                <button type="submit" className="auth-button" disabled={isSubmitting}>
                  {isSubmitting ? 'Đang xử lý...' : 'Đổi mật khẩu'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'account' && (
            <div className="settings-content">
              <h3>Quản lý tài khoản</h3>

              <div className="account-section">
                <h4>Email xác nhận</h4>
                <p>Nếu bạn chưa nhận được email xác nhận, hãy gửi lại.</p>
                <button onClick={handleResendVerification} className="auth-button secondary">
                  Gửi lại email xác nhận
                </button>
                {errors.resend && <div className="error-text">{errors.resend}</div>}
              </div>

              <div className="account-section danger">
                <h4 style={{ color: '#ef4444' }}>Xóa tài khoản</h4>
                <p style={{ color: '#64748b' }}>
                  Hành động này sẽ vô hiệu hóa tài khoản của bạn. Bạn sẽ không thể đăng nhập lại.
                  Tất cả dữ liệu sẽ được giữ lại nhưng tài khoản sẽ bị khóa.
                </p>
                <div className="form-group">
                  <label className="label">Nhập "XÁC NHẬN XÓA" để tiếp tục</label>
                  <input
                    type="text"
                    value={deactivateConfirm}
                    onChange={(e) => setDeactivateConfirm(e.target.value)}
                    className="input-field"
                    placeholder="XÁC NHẬN XÓA"
                  />
                </div>
                <button
                  onClick={handleDeactivateAccount}
                  className="auth-button danger"
                  disabled={isSubmitting}
                >
                  <AlertTriangle size={18} style={{ marginRight: '8px' }} />
                  {isSubmitting ? 'Đang xử lý...' : 'Xóa tài khoản'}
                </button>
                {errors.deactivate && <div className="error-text">{errors.deactivate}</div>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserSettingsPage;