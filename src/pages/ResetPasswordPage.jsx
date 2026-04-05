import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, ArrowLeft, ShieldCheck, ArrowRight } from 'lucide-react';
import axios from 'axios'; // Import axios
import './LoginPage.css'; 
import logoCareCV from '../assets/Logo.jpg'; 

const PasswordStrengthMeter = ({ password }) => {
    const calculateStrength = (pass) => {
        let score = 0;
        if (!pass) return score;
        if (pass.length >= 8) score += 25;
        if (pass.match(/[a-z]/) && pass.match(/[A-Z]/)) score += 25;
        if (pass.match(/\d/)) score += 25;
        if (pass.match(/[^a-zA-Z\d]/)) score += 25;
        return score;
    };

    const strength = calculateStrength(password);
    let color = '#e2e8f0'; let text = 'Chưa nhập';
    if (strength > 0 && strength <= 25) { color = '#ef4444'; text = 'Rất yếu'; }
    else if (strength <= 50) { color = '#f59e0b'; text = 'Yếu'; }
    else if (strength <= 75) { color = '#3b82f6'; text = 'Khá'; }
    else if (strength === 100) { color = '#10b981'; text = 'Rất mạnh'; }

    return (
        <div style={{ marginTop: '12px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: '600', marginBottom: '6px' }}>
                <span style={{ color: '#64748b' }}>Độ bảo mật mật khẩu:</span><span style={{ color: color }}>{text}</span>
            </div>
            <div style={{ display: 'flex', gap: '4px', height: '6px' }}>
                {[25, 50, 75, 100].map((level) => (
                    <div key={level} style={{ flex: 1, borderRadius: '4px', background: strength >= level ? color : '#e2e8f0', transition: 'background 0.3s ease' }} />
                ))}
            </div>
        </div>
    );
};

const ResetPasswordPage = () => {
    const [showPass1, setShowPass1] = useState(false);
    const [showPass2, setShowPass2] = useState(false);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const navigate = useNavigate();

    // Lấy thông tin xác thực từ các bước trước
    useEffect(() => {
        const savedEmail = localStorage.getItem('reset_email');
        const verifiedOtp = localStorage.getItem('verified_otp');
        
        if (!savedEmail || !verifiedOtp) {
            alert("Phiên làm việc hết hạn, vui lòng thực hiện lại từ đầu.");
            navigate('/quen-mat-khau');
        } else {
            setEmail(savedEmail);
            setOtp(verifiedOtp);
        }
    }, [navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) return alert("Mật khẩu xác nhận không khớp!");
        if (password.length < 8) return alert("Mật khẩu phải từ 8 ký tự trở lên!");

        setIsSubmitting(true);
        try {
            // GỌI API BACKEND THẬT
            const response = await axios.post('http://127.0.0.1:8000/api/auth/reset-password', {
                email: email,
                otp: otp,
                new_password: password
            });

            alert(response.data.message);
            
            // Xóa dữ liệu tạm để bảo mật
            localStorage.removeItem('reset_email');
            localStorage.removeItem('verified_otp');
            
            navigate('/dang-nhap');
        } catch (error) {
            alert(error.response?.data?.detail || "Lỗi khi cập nhật mật khẩu.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="auth-page-wrapper">
            <div className="auth-form-panel">
                <div className="auth-form-container">
                    <Link to="/dang-nhap" className="btn-back-home">
                        <ArrowLeft size={18} /> Quay lại Đăng nhập
                    </Link>
                    <Link to="/"><img src={logoCareCV} alt="CareCV Logo" className="auth-logo-top" style={{ height: '36px' }} /></Link>
                    <div className="auth-header">
                        <h1 className="auth-title">Tạo mật khẩu mới</h1>
                        <p className="auth-subtitle">Thiết lập mật khẩu mới cho tài khoản: <strong style={{color:'#0f172a'}}>{email}</strong></p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group" style={{ marginBottom: '8px' }}>
                            <label className="label">Mật khẩu mới</label>
                            <div className="input-wrapper">
                                <input type={showPass1 ? "text" : "password"} placeholder="Nhập ít nhất 8 ký tự..." className="input-field" value={password} onChange={(e) => setPassword(e.target.value)} required />
                                <Lock className="input-icon" size={20} />
                                <button type="button" onClick={() => setShowPass1(!showPass1)} className="btn-icon-right">
                                    {showPass1 ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <PasswordStrengthMeter password={password} />

                        <div className="form-group" style={{ marginBottom: '32px' }}>
                            <label className="label">Xác nhận mật khẩu</label>
                            <div className="input-wrapper">
                                <input type={showPass2 ? "text" : "password"} placeholder="Nhập lại mật khẩu mới..." className="input-field" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                                <Lock className="input-icon" size={20} />
                                <button type="button" onClick={() => setShowPass2(!showPass2)} className="btn-icon-right">
                                    {showPass2 ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="btn-primary-auth" disabled={isSubmitting}>
                            {isSubmitting ? 'Đang cập nhật...' : 'Cập nhật mật khẩu'}
                            {!isSubmitting && <ArrowRight size={18} />}
                        </button>
                    </form>
                </div>
            </div>

            <div className="auth-branding-panel">
                <div className="branding-content">
                    <div className="branding-badge"><ShieldCheck size={16}/> Khôi phục tài khoản</div>
                    <h2 className="branding-title">Thiết lập lại Quyền truy cập.</h2>
                    <p className="branding-desc">Bạn đang ở bước cuối cùng. Sau khi thiết lập mật khẩu mới, bạn có thể đăng nhập ngay lập tức để tiếp tục sử dụng dịch vụ của CareCV.</p>
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordPage;