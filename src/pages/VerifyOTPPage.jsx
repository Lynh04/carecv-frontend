import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, ArrowRight, MailOpen, RefreshCw } from 'lucide-react';
import axios from 'axios';
import './LoginPage.css'; 
import './VerifyOTPPage.css';
import logoCareCV from '../assets/Logo.jpg'; 

const VerifyOTPPage = () => {
    const navigate = useNavigate();
    const [otp, setOtp] = useState(new Array(6).fill(""));
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [email, setEmail] = useState('');

    // Lấy email đã nhập từ màn hình trước
    useEffect(() => {
        const savedEmail = localStorage.getItem('reset_email');
        if (!savedEmail) {
            navigate('/quen-mat-khau'); // Nếu không có email thì bắt quay lại
        } else {
            setEmail(savedEmail);
        }
    }, [navigate]);

    const handleChange = (element, index) => {
        if (isNaN(element.value)) return false;
        const newOtp = [...otp.map((d, idx) => (idx === index ? element.value : d))];
        setOtp(newOtp);
        if (element.nextSibling && element.value !== "") {
            element.nextSibling.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace' && !otp[index] && e.target.previousSibling) {
             e.target.previousSibling.focus();
        }
    };

    // Hàm Xử lý Gửi lại mã
    const handleResendOTP = async () => {
        setIsResending(true);
        try {
            await axios.post('http://127.0.0.1:8000/api/auth/forgot-password', { email });
            alert("Mã OTP mới đã được gửi! Vui lòng kiểm tra email.");
        } catch (error) {
            alert("Lỗi khi gửi lại mã, vui lòng thử lại!");
        } finally {
            setIsResending(false);
        }
    };

    // Hàm Xác thực OTP
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const otpCode = otp.join("");
        
        if (otpCode.length < 6) {
            alert("Vui lòng nhập đủ 6 số OTP");
            setIsSubmitting(false);
            return;
        }

        try {
            // GỌI API VERIFY OTP
            await axios.post('http://127.0.0.1:8000/api/auth/verify-otp', { 
                email: email, 
                otp: otpCode 
            });
            
            // QUAN TRỌNG: LƯU MÃ OTP ĐỂ TRANG SAU DÙNG TỚI
            localStorage.setItem('verified_otp', otpCode);
            navigate('/dat-lai-mat-khau'); 
            
        } catch (error) {
            alert(error.response?.data?.detail || "Mã OTP không chính xác hoặc đã hết hạn!");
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
                            <MailOpen size={28} color="#2563eb" />
                        </div>
                        <h1 className="auth-title">Kiểm tra Email của bạn</h1>
                        <p className="auth-subtitle">Chúng tôi vừa gửi một mã xác minh gồm 6 chữ số đến email <strong style={{color: '#0f172a'}}>{email}</strong>. Vui lòng nhập mã đó vào ô bên dưới.</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="otp-container">
                            {otp.map((data, index) => (
                                <input
                                    className="otp-box"
                                    type="text"
                                    name="otp"
                                    maxLength="1"
                                    key={index}
                                    value={data}
                                    onChange={e => handleChange(e.target, index)}
                                    onKeyDown={e => handleKeyDown(e, index)}
                                    onFocus={e => e.target.select()}
                                    required
                                />
                            ))}
                        </div>

                        <button type="submit" className="btn-primary-auth" disabled={isSubmitting || otp.join("").length < 6}>
                            {isSubmitting ? 'Đang xác thực...' : 'Xác thực mã OTP'}
                            {!isSubmitting && <ArrowRight size={18} />}
                        </button>
                    </form>

                    <div style={{ textAlign: 'center', marginTop: '32px' }}>
                        <p className="auth-footer-text" style={{ marginTop: 0 }}>
                            Chưa nhận được mã? 
                            <button 
                                type="button"
                                onClick={handleResendOTP}
                                disabled={isResending}
                                style={{ background: 'none', border: 'none', color: isResending ? '#94a3b8' : '#2563eb', fontWeight: 600, cursor: isResending ? 'not-allowed' : 'pointer', fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '4px', marginLeft: '4px' }}
                            >
                                <RefreshCw size={14} className={isResending ? "spin-icon" : ""} /> 
                                {isResending ? 'Đang gửi lại...' : 'Gửi lại ngay'}
                            </button>
                        </p>
                    </div>
                </div>
            </div>

            <div className="auth-branding-panel">
                <div className="branding-content">
                    <div className="branding-badge"><ShieldCheck size={16}/> Bảo mật cấp độ Doanh nghiệp</div>
                    <h2 className="branding-title">Bảo vệ tài khoản của bạn.</h2>
                    <p className="branding-desc">Tại CareCV, dữ liệu cá nhân và hồ sơ ứng tuyển của bạn luôn được bảo vệ bằng các thuật toán mã hóa hiện đại nhất.</p>
                </div>
            </div>
        </div>
    );
};

export default VerifyOTPPage;