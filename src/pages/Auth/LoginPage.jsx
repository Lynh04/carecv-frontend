// src/pages/LoginPage.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, CheckCircle2, Bot, Sparkles, AlertCircle, ArrowRight, ShieldCheck, Zap, ArrowLeft } from 'lucide-react';
import api from '../../api';
import { GoogleOAuthProvider, useGoogleLogin } from '@react-oauth/google';
import './LoginPage.css';
import logoCareCV from '../../assets/Logo.jpg'; 

const FormInput = ({ label, icon: Icon, type, placeholder, value, onChange, error, rightElement }) => {
    return (
        <div className="form-group" style={{ marginBottom: error ? '28px' : '24px' }}>
            <label className="label" style={{ color: error ? '#ef4444' : '#1e293b' }}>{label}</label>
            <div className="input-wrapper">
                <input type={type} placeholder={placeholder} className={`input-field ${error ? 'input-error' : ''}`} value={value} onChange={onChange} style={{ borderColor: error ? '#fca5a5' : '#cbd5e1' }} />
                <Icon className="input-icon" size={20} style={{ color: error ? '#ef4444' : '#94a3b8' }} />
                {rightElement && rightElement}
            </div>
            {error && <div style={{ color: '#ef4444', fontSize: '13px', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px', position: 'absolute' }}><AlertCircle size={14} /> {error}</div>}
        </div>
    );
};

const BrandingCarousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const slides = [
        {
            title: "Khám phá cơ hội nghề nghiệp đột phá.",
            desc: "Hệ thống phân tích CV tự động của chúng tôi giúp ứng viên tối ưu hóa hồ sơ và nhà tuyển dụng tìm kiếm nhân tài với độ chính xác tuyệt đối nhờ sức mạnh của Machine Learning.",
            features: [
                { icon: CheckCircle2, title: "Phân tích Semantic Matching", sub: "Chấm điểm độ khớp CV và JD chuẩn xác." },
                { icon: Sparkles, title: "Trợ lý ảo Gemini API", sub: "Tối ưu nội dung và sinh email tự động." }
            ]
        },
        {
            title: "Bảo mật & Tốc độ vượt trội.",
            desc: "Dữ liệu của bạn được mã hóa an toàn. Hệ thống xử lý hàng ngàn CV chỉ trong chớp mắt nhờ kiến trúc Hybrid AI tối ưu trên server Local và Cloud.",
            features: [
                { icon: ShieldCheck, title: "An toàn dữ liệu tuyệt đối", sub: "Tuân thủ tiêu chuẩn bảo mật ATS." },
                { icon: Zap, title: "Hiệu năng xử lý siêu tốc", sub: "Giảm 80% thời gian sàng lọc hồ sơ." }
            ]
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => setCurrentSlide((prev) => (prev + 1) % slides.length), 5000); 
        return () => clearInterval(timer);
    }, [slides.length]);

    const slide = slides[currentSlide];

    return (
        <div className="branding-content">
            <div className="branding-badge"><Bot size={16}/> Nền tảng ATS AI Thế hệ mới</div>
            <h2 className="branding-title" style={{ transition: 'opacity 0.5s', opacity: 1 }}>{slide.title}</h2>
            <p className="branding-desc" style={{ transition: 'opacity 0.5s', opacity: 1 }}>{slide.desc}</p>
            <div className="branding-feature-list">
                {slide.features.map((feat, idx) => {
                    const IconComp = feat.icon;
                    return (
                        <div key={idx} className="feature-item-auth">
                            <IconComp className="feature-icon-auth" size={24} />
                            <div><strong style={{display: 'block', fontSize: '15px'}}>{feat.title}</strong><span style={{fontSize: '13px', color: '#cbd5e1'}}>{feat.sub}</span></div>
                        </div>
                    );
                })}
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '40px' }}>
                {slides.map((_, idx) => (
                    <div key={idx} style={{ height: '6px', width: currentSlide === idx ? '24px' : '6px', borderRadius: '3px', background: currentSlide === idx ? '#38bdf8' : 'rgba(255,255,255,0.2)', transition: 'all 0.3s ease' }} />
                ))}
            </div>
        </div>
    );
};

const LoginPageContent = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [countdown, setCountdown] = useState(3);
    const [targetRoute, setTargetRoute] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        let timer;
        if (showSuccessModal && countdown > 0) timer = setInterval(() => setCountdown(prev => prev - 1), 1000);
        else if (showSuccessModal && countdown === 0) navigate(targetRoute);
        return () => clearInterval(timer);
    }, [showSuccessModal, countdown, navigate, targetRoute]);

    const validateForm = () => {
        const newErrors = {};
        if (!email) newErrors.email = 'Vui lòng nhập địa chỉ email.';
        else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email không đúng định dạng.';
        if (!password) newErrors.password = 'Vui lòng nhập mật khẩu.';
        else if (password.length < 6) newErrors.password = 'Mật khẩu phải chứa ít nhất 6 ký tự.';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0; 
    };

    const handleLoginSubmit = async (e) => {
        e.preventDefault(); 
        if (!validateForm()) return; 

        try {
            const response = await api.post('/api/login', { email, password });
            const { user: userData, access_token, refresh_token } = response.data;
            
            // Lưu thông tin vào LocalStorage
            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('access_token', access_token);
            localStorage.setItem('refresh_token', refresh_token);

            let route = '/';
            if (userData.role === 'candidate') route = '/candidate-home';
            else if (userData.role === 'recruiter') route = '/recruiter-home';
            else if (userData.role === 'admin') route = '/admin';

            setTargetRoute(route);
            setShowSuccessModal(true);
        } catch (error) {
            if (error.response && error.response.data) setErrors({ ...errors, server: error.response.data.detail || 'Đăng nhập thất bại.' });
            else setErrors({ ...errors, server: "Không thể kết nối đến Máy chủ hệ thống." });
        } finally {
            setIsSubmitting(false);
        }
    };

    const loginWithGoogle = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                const res = await api.post('/api/auth/google', { token: tokenResponse.access_token, role: 'candidate' });
                const { user: userData, access_token, refresh_token } = res.data;
                
                // Lưu thông tin vào LocalStorage
                localStorage.setItem('user', JSON.stringify(userData));
                localStorage.setItem('access_token', access_token);
                localStorage.setItem('refresh_token', refresh_token);
                
                let route = userData.role === 'recruiter' ? '/recruiter-home' : '/candidate-home';
                setTargetRoute(route);
                setShowSuccessModal(true);
            } catch (error) {
                setErrors({ server: "Xác thực Google thất bại tại Server. Vui lòng thử lại!" });
            }
        },
        onError: () => setErrors({ server: "Google OAuth popup bị đóng hoặc bị lỗi." }),
    });
    
    return (
        <div className="auth-page-wrapper">
            {showSuccessModal && (
                <div className="success-modal-overlay">
                    <div className="success-modal-card">
                        <div className="success-icon-wrapper"><CheckCircle2 size={48} color="#16a34a" /></div>
                        <h2 className="success-modal-title">Đăng nhập thành công!</h2>
                        <p className="success-modal-text">Hệ thống đang chuẩn bị Workspace cho bạn. Sẽ chuyển hướng tự động sau <strong>{countdown}</strong> giây...</p>
                        <div className="countdown-bar-bg"><div className="countdown-bar-fill" style={{ width: `${(countdown / 3) * 100}%` }}></div></div>
                    </div>
                </div>
            )}

            <div className="auth-form-panel">
                <div className="auth-form-container">
                    
                    <Link to="/" className="btn-back-home" title="Trở về trang chủ">
                        <ArrowLeft size={18} /> Quay lại trang chủ
                    </Link>

                    <Link to="/" title="Về trang chủ">
                        <img src={logoCareCV} alt="CareCV Logo" className="auth-logo-top" style={{ height: '36px', width: 'auto' }} />
                    </Link>
                    
                    <div className="auth-header">
                        <h1 className="auth-title">Chào mừng trở lại! 👋</h1>
                        <p className="auth-subtitle">Đăng nhập để tiếp tục quản lý sự nghiệp và trải nghiệm bộ công cụ phân tích CV bằng AI.</p>
                    </div>

                    {errors.server && (
                        <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', color: '#ef4444', padding: '12px 16px', borderRadius: '12px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '500' }}>
                            <AlertCircle size={18} /> {errors.server}
                        </div>
                    )}

                    <form onSubmit={handleLoginSubmit} noValidate>
                        <FormInput label="Địa chỉ Email" icon={Mail} type="email" placeholder="Nhập email của bạn (vd: user@example.com)" value={email} onChange={(e) => { setEmail(e.target.value); if(errors.email) setErrors({...errors, email: null}) }} error={errors.email} />
                        <FormInput label="Mật khẩu bảo mật" icon={Lock} type={showPassword ? "text" : "password"} placeholder="Nhập mật khẩu của bạn..." value={password} onChange={(e) => { setPassword(e.target.value); if(errors.password) setErrors({...errors, password: null}) }} error={errors.password} rightElement={<button type="button" onClick={() => setShowPassword(!showPassword)} className="btn-icon-right">{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>} />

                        <div className="flex-between">
                            <label className="checkbox-group">
                                <input type="checkbox" className="checkbox-custom" defaultChecked />
                                <span style={{ fontSize: '14px', color: '#475569', fontWeight: '500' }}>Ghi nhớ phiên đăng nhập</span>
                            </label>
                            <Link to="/quen-mat-khau" className="link-text">Quên mật khẩu?</Link>
                        </div>

                        <button type="submit" className="btn-primary-auth" disabled={isSubmitting}>
                            {isSubmitting ? 'Đang xác thực...' : 'Đăng nhập vào hệ thống'}
                            {!isSubmitting && <ArrowRight size={18} />}
                        </button>
                    </form>

                    <div className="divider-auth"><span>HOẶC ĐĂNG NHẬP NHANH QUA</span></div>

                    <div className="social-login-grid">
                        <button type="button" className="btn-social-auth" onClick={() => loginWithGoogle()}><img src="https://authjs.dev/img/providers/google.svg" alt="Google Logo" /> Google</button>
                        <button type="button" className="btn-social-auth" onClick={() => alert("Tính năng LinkedIn Auth đang được phát triển.")}><img src="https://authjs.dev/img/providers/linkedin.svg" alt="LinkedIn Logo" /> LinkedIn</button>
                    </div>

                    <p className="auth-footer-text">
                        Bạn là người mới? <Link to="/dang-ky" className="link-text">Tạo tài khoản miễn phí</Link>
                    </p>
                </div>
            </div>

            <div className="auth-branding-panel">
                <BrandingCarousel />
            </div>
        </div>
    );
};

const LoginPage = () => {
    const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    return (
        <GoogleOAuthProvider clientId={googleClientId}>
            <LoginPageContent />
        </GoogleOAuthProvider>
    );
};

export default LoginPage;