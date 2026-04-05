import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, ShieldCheck, ArrowRight, KeyRound } from 'lucide-react';
import axios from 'axios'; // Đã thêm axios
import './LoginPage.css'; 
import logoCareCV from '../assets/Logo.jpg';

const ForgotPasswordPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            // Gọi API thật
            const res = await axios.post('http://127.0.0.1:8000/api/auth/forgot-password', { email });
            
            // Lưu email lại để trang OTP còn biết gửi cho ai
            localStorage.setItem('reset_email', email);
            
            alert(res.data.message);
            navigate('/xac-nhan-otp');
        } catch (error) {
            alert(error.response?.data?.detail || "Không thể kết nối đến máy chủ.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="auth-page-wrapper">
            <div className="auth-form-panel">
                <div className="auth-form-container">
                    <Link to="/dang-nhap" className="btn-back-home" title="Trở về">
                        <ArrowLeft size={18} /> Quay lại Đăng nhập
                    </Link>
                    <Link to="/"><img src={logoCareCV} alt="CareCV Logo" className="auth-logo-top" style={{ height: '36px' }} /></Link>
                    
                    <div className="auth-header">
                        <div style={{ width: '56px', height: '56px', background: '#eff6ff', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                            <KeyRound size={28} color="#2563eb" />
                        </div>
                        <h1 className="auth-title">Quên mật khẩu?</h1>
                        <p className="auth-subtitle">Đừng lo lắng! Vui lòng nhập địa chỉ email liên kết với tài khoản của bạn để nhận mã OTP khôi phục mật khẩu.</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group" style={{ marginBottom: '32px' }}>
                            <label className="label">Địa chỉ Email của bạn</label>
                            <div className="input-wrapper">
                                <input 
                                    type="email" 
                                    placeholder="Nhập email (vd: name@domain.com)..." 
                                    className="input-field" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required 
                                />
                                <Mail className="input-icon" size={20} />
                            </div>
                        </div>

                        <button type="submit" className="btn-primary-auth" disabled={isSubmitting || !email}>
                            {isSubmitting ? 'Đang gửi mã...' : 'Gửi mã xác nhận OTP'}
                            {!isSubmitting && <ArrowRight size={18} />}
                        </button>
                    </form>
                </div>
            </div>

            <div className="auth-branding-panel">
                <div className="branding-content">
                    <div className="branding-badge"><ShieldCheck size={16}/> Hỗ trợ Khôi phục</div>
                    <h2 className="branding-title">Chúng tôi luôn ở đây để giúp bạn.</h2>
                    <p className="branding-desc">Quá trình khôi phục tài khoản diễn ra nhanh chóng và an toàn. Chỉ cần vài bước đơn giản xác thực qua email, bạn sẽ lấy lại được quyền truy cập vào hệ sinh thái của CareCV.</p>
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;