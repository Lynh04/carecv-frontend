// src/pages/RegisterPage.jsx
// =========================================================================
// CARECV ENHANCED REGISTRATION PAGE
// Architecture: Split Layout (Branding Left, Form Right) 
// Features: Password Strength Meter, Role toggles, Clean UI (No Social Auth)
// =========================================================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, CheckCircle2, Bot, Target, AlertCircle, Briefcase, GraduationCap, ArrowLeft } from 'lucide-react';
import api from '../../api';
import './LoginPage.css';
import logoCareCV from '../../assets/Logo.jpg'; 

// =========================================================================
// THÀNH PHẦN KIỂM TRA ĐỘ MẠNH MẬT KHẨU
// =========================================================================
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
            {strength > 0 && strength < 75 && (<div style={{ fontSize: '11px', color: '#64748b', marginTop: '6px' }}>* Mẹo: Thêm số, ký tự đặc biệt (!@#) hoặc chữ in hoa để bảo mật hơn.</div>)}
        </div>
    );
};

// =========================================================================
// COMPONENT CHÍNH
// =========================================================================
const RegisterPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedRole, setSelectedRole] = useState('candidate'); 
    
    // Form data
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errors, setErrors] = useState({});
    
    const navigate = useNavigate();

    // Validate Dữ liệu
    const validateForm = () => {
        const newErrors = {};
        if (!fullName.trim()) newErrors.fullName = 'Họ và tên không được để trống.';
        else if (fullName.length < 3) newErrors.fullName = 'Tên phải dài ít nhất 3 ký tự.';
        
        if (!email) newErrors.email = 'Vui lòng nhập địa chỉ email.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Email không hợp lệ (vd: abc@domain.com).';
        
        if (!password) newErrors.password = 'Vui lòng thiết lập mật khẩu.';
        else if (password.length < 8) newErrors.password = 'Mật khẩu phải từ 8 ký tự trở lên để đảm bảo an toàn.';
        
        if (password !== confirmPassword) newErrors.confirmPassword = 'Mật khẩu xác nhận không khớp.';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Submit Đăng ký
    const handleRegisterSubmit = async (e) => {
        e.preventDefault(); 
        if (!validateForm()) return;

        setIsSubmitting(true);
        try {
            // Đã sửa localhost thành 127.0.0.1
            const response = await api.post('/api/register', { 
                fullName, 
                email, 
                password, 
                role: selectedRole 
            });
            alert(`Tuyệt vời! ${response.data.message || 'Tài khoản đã được tạo thành công.'} Vui lòng kiểm tra email để xác nhận tài khoản.`); 
            navigate('/dang-nhap?registered=true');
        } catch (error) {
            if (error.response && error.response.data) {
                setErrors({ ...errors, server: error.response.data.detail || 'Email này có thể đã tồn tại trong hệ thống.' });
            } else {
                setErrors({ ...errors, server: "Máy chủ hiện không phản hồi. Vui lòng thử lại sau." });
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="auth-page-wrapper">
            {/* PANEL TRÁI: BRANDING */}
            <div className="auth-branding-panel" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #0d9488 100%)' }}>
                <div className="branding-content">
                    <div className="branding-badge"><Target size={16}/> Khởi đầu Hành trình mới</div>
                    <h2 className="branding-title">Xây dựng Hồ sơ Tương lai cùng CareCV.</h2>
                    <p className="branding-desc">Tham gia hệ sinh thái tuyển dụng thông minh. Tự động hóa quá trình tạo CV chuyên nghiệp vượt qua mọi bộ lọc ATS và kết nối trực tiếp với các doanh nghiệp hàng đầu.</p>
                    <div className="branding-feature-list">
                        <div className="feature-item-auth" style={{ background: 'rgba(204, 251, 241, 0.1)' }}>
                            <Bot className="feature-icon-auth" style={{color: '#5eead4'}} size={24} />
                            <div><strong style={{display: 'block', fontSize: '15px'}}>AI CV Builder Chuyên nghiệp</strong><span style={{fontSize: '13px', color: '#cbd5e1'}}>Tự động sinh từ khóa chuẩn ATS bằng Generative AI.</span></div>
                        </div>
                        <div className="feature-item-auth" style={{ background: 'rgba(204, 251, 241, 0.1)' }}>
                            <CheckCircle2 className="feature-icon-auth" style={{color: '#5eead4'}} size={24} />
                            <div><strong style={{display: 'block', fontSize: '15px'}}>Chi phí 0 Đồng cho Ứng viên</strong><span style={{fontSize: '13px', color: '#cbd5e1'}}>Tận hưởng toàn bộ quyền năng AI hoàn toàn miễn phí.</span></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* PANEL PHẢI: FORM ĐĂNG KÝ (ĐÃ XÓA SOCIAL LOGIN) */}
            <div className="auth-form-panel" style={{ overflowY: 'auto' }}>
                <div className="auth-form-container" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
                    
                    <Link to="/" className="btn-back-home" title="Trở về trang chủ">
                        <ArrowLeft size={18} /> Quay lại trang chủ
                    </Link>

                    <Link to="/"><img src={logoCareCV} alt="CareCV Logo" className="auth-logo-top" style={{ height: '36px' }} /></Link>
                    
                    <div className="auth-header" style={{ marginBottom: '32px' }}>
                        <h1 className="auth-title">Đăng ký tài khoản</h1>
                        <p className="auth-subtitle">Chỉ mất 1 phút để gia nhập nền tảng tuyển dụng thông minh.</p>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
                        <div onClick={() => setSelectedRole('candidate')} style={{ flex: 1, padding: '16px', borderRadius: '12px', border: `2px solid ${selectedRole === 'candidate' ? '#0d9488' : '#e2e8f0'}`, background: selectedRole === 'candidate' ? '#f0fdfa' : 'white', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                            <GraduationCap size={24} color={selectedRole === 'candidate' ? '#0d9488' : '#94a3b8'} />
                            <span style={{ fontSize: '14px', fontWeight: '600', color: selectedRole === 'candidate' ? '#0f172a' : '#64748b' }}>Tôi là Ứng viên</span>
                        </div>
                        <div onClick={() => setSelectedRole('recruiter')} style={{ flex: 1, padding: '16px', borderRadius: '12px', border: `2px solid ${selectedRole === 'recruiter' ? '#2563eb' : '#e2e8f0'}`, background: selectedRole === 'recruiter' ? '#eff6ff' : 'white', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                            <Briefcase size={24} color={selectedRole === 'recruiter' ? '#2563eb' : '#94a3b8'} />
                            <span style={{ fontSize: '14px', fontWeight: '600', color: selectedRole === 'recruiter' ? '#0f172a' : '#64748b' }}>Nhà Tuyển dụng</span>
                        </div>
                    </div>

                    {errors.server && <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', color: '#ef4444', padding: '12px', borderRadius: '8px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '500' }}><AlertCircle size={18} /> {errors.server}</div>}

                    <form onSubmit={handleRegisterSubmit} noValidate>
                        <div className="form-group" style={{ marginBottom: errors.fullName ? '28px' : '20px' }}>
                            <label className="label">Họ và tên đầy đủ</label>
                            <div className="input-wrapper">
                                <input type="text" placeholder="Ví dụ: Nguyễn Văn A" className={`input-field ${errors.fullName ? 'input-error' : ''}`} value={fullName} onChange={(e) => { setFullName(e.target.value); setErrors({...errors, fullName: null}) }} style={{ borderColor: errors.fullName ? '#fca5a5' : '#cbd5e1' }} />
                                <User className="input-icon" size={20} style={{ color: errors.fullName ? '#ef4444' : '#94a3b8' }} />
                            </div>
                            {errors.fullName && <div style={{ color: '#ef4444', fontSize: '12px', marginTop: '6px' }}>{errors.fullName}</div>}
                        </div>

                        <div className="form-group" style={{ marginBottom: errors.email ? '28px' : '20px' }}>
                            <label className="label">Địa chỉ Email</label>
                            <div className="input-wrapper">
                                <input type="email" placeholder="name@domain.com" className={`input-field ${errors.email ? 'input-error' : ''}`} value={email} onChange={(e) => { setEmail(e.target.value); setErrors({...errors, email: null}) }} style={{ borderColor: errors.email ? '#fca5a5' : '#cbd5e1' }} />
                                <Mail className="input-icon" size={20} style={{ color: errors.email ? '#ef4444' : '#94a3b8' }} />
                            </div>
                            {errors.email && <div style={{ color: '#ef4444', fontSize: '12px', marginTop: '6px' }}>{errors.email}</div>}
                        </div>

                        <div className="form-group" style={{ marginBottom: errors.password ? '12px' : '8px' }}>
                            <label className="label">Tạo Mật khẩu</label>
                            <div className="input-wrapper">
                                <input type={showPassword ? "text" : "password"} placeholder="Nhập ít nhất 8 ký tự..." className={`input-field ${errors.password ? 'input-error' : ''}`} value={password} onChange={(e) => { setPassword(e.target.value); setErrors({...errors, password: null}) }} style={{ borderColor: errors.password ? '#fca5a5' : '#cbd5e1' }} />
                                <Lock className="input-icon" size={20} style={{ color: errors.password ? '#ef4444' : '#94a3b8' }} />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="btn-icon-right">{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>
                            </div>
                            {errors.password && <div style={{ color: '#ef4444', fontSize: '12px', marginTop: '6px' }}>{errors.password}</div>}
                        </div>

                        <PasswordStrengthMeter password={password} />

                        <div className="form-group" style={{ marginBottom: errors.confirmPassword ? '28px' : '32px' }}>
                            <label className="label">Xác nhận Mật khẩu</label>
                            <div className="input-wrapper">
                                <input type={showConfirmPassword ? "text" : "password"} placeholder="Nhập lại mật khẩu ở trên..." className={`input-field ${errors.confirmPassword ? 'input-error' : ''}`} value={confirmPassword} onChange={(e) => { setConfirmPassword(e.target.value); setErrors({...errors, confirmPassword: null}) }} style={{ borderColor: errors.confirmPassword ? '#fca5a5' : '#cbd5e1' }} />
                                <Lock className="input-icon" size={20} style={{ color: errors.confirmPassword ? '#ef4444' : '#94a3b8' }} />
                                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="btn-icon-right">{showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>
                            </div>
                            {errors.confirmPassword && <div style={{ color: '#ef4444', fontSize: '12px', marginTop: '6px' }}>{errors.confirmPassword}</div>}
                        </div>

                        <button type="submit" className="btn-primary-auth" style={{ background: selectedRole === 'candidate' ? '#0d9488' : '#2563eb', marginTop: '16px' }} disabled={isSubmitting}>
                            {isSubmitting ? 'Đang khởi tạo tài khoản...' : 'Đồng ý & Tạo tài khoản'}
                        </button>
                    </form>

                    <div style={{ textAlign: 'center', marginTop: '32px', borderTop: '1px solid #e2e8f0', paddingTop: '24px' }}>
                        <p className="auth-footer-text" style={{ marginTop: 0 }}>
                            Đã có tài khoản từ trước? <Link to="/dang-nhap" className="link-text" style={{ color: selectedRole === 'candidate' ? '#0d9488' : '#2563eb' }}>Đăng nhập tại đây</Link>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default RegisterPage;