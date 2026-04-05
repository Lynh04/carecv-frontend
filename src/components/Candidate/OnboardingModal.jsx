// src/components/Candidate/OnboardingModal.jsx
import React, { useState } from 'react';
import axios from 'axios'; // BẮT BUỘC PHẢI IMPORT AXIOS
import { Target, Rocket, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

const OnboardingModal = ({ userPrefs, setUserPrefs, closeModal }) => {
  const [onboardStep, setOnboardStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // HÀM LƯU DỮ LIỆU KHI BẤM NÚT CUỐI CÙNG
  const handleCompleteOnboarding = async () => {
    setIsSubmitting(true);
    try {
        const currentUser = JSON.parse(localStorage.getItem('user'));
        if (!currentUser) return alert("Không tìm thấy thông tin đăng nhập!");

        // 1. Gửi API lưu xuống Database
        await axios.post('http://127.0.0.1:8000/api/onboarding', {
            user_id: currentUser.id,
            category: userPrefs.category,
            location: userPrefs.location,
            experience: userPrefs.experience,
            salary: userPrefs.salary
        });

        // 2. Cập nhật lại LocalStorage để F5 không bị hỏi lại
        const updatedUser = {
            ...currentUser,
            is_onboarded: true, // <--- BIẾN QUAN TRỌNG ĐỂ CHẶN VÒNG LẶP
            category: userPrefs.category,
            location: userPrefs.location,
            experience: userPrefs.experience,
            salary: userPrefs.salary
        };
        localStorage.setItem('user', JSON.stringify(updatedUser));

        // 3. Đóng Modal
        closeModal();
    } catch (error) {
        console.error("Lỗi:", error);
        alert("Lưu thông tin thất bại, vui lòng kiểm tra kết nối mạng!");
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="onboarding-overlay">
      <div className="onboarding-card fade-in-up">
        <div className="onboard-header">
            <div className="onboard-icon-box"><Target size={28} color="#2563eb" /></div>
            <h2 className="onboard-title">Thiết lập Hồ sơ Nhu cầu</h2>
            <p className="onboard-desc">Giúp AI hiểu rõ mong muốn của bạn để gợi ý công việc chuẩn xác nhất.</p>
        </div>

        <div className="onboard-progress">
            <div className={`progress-step ${onboardStep >= 1 ? 'active' : ''}`}></div>
            <div className={`progress-step ${onboardStep >= 2 ? 'active' : ''}`}></div>
            <div className={`progress-step ${onboardStep >= 3 ? 'active' : ''}`}></div>
        </div>

        {onboardStep === 1 && (
            <div className="onboard-body slide-in-right">
                <label className="onboard-label">Ngành nghề bạn quan tâm nhất là gì?</label>
                <div className="pref-grid">
                    {['Software Engineering', 'UI/UX Design', 'Data Science', 'Marketing', 'Sales/Business', 'Khác'].map(cat => (
                        <div key={cat} className={`pref-option ${userPrefs.category === cat ? 'selected' : ''}`} onClick={() => setUserPrefs({...userPrefs, category: cat})}>{cat}</div>
                    ))}
                </div>
            </div>
        )}

        {onboardStep === 2 && (
            <div className="onboard-body slide-in-right">
                <div style={{ marginBottom: '24px' }}>
                    <label className="onboard-label">Địa điểm làm việc mong muốn?</label>
                    <div className="pref-grid">
                        {['TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng', 'Làm việc từ xa (Remote)'].map(loc => (
                            <div key={loc} className={`pref-option ${userPrefs.location === loc ? 'selected' : ''}`} onClick={() => setUserPrefs({...userPrefs, location: loc})}>{loc}</div>
                        ))}
                    </div>
                </div>
                <div>
                    <label className="onboard-label">Kinh nghiệm hiện tại của bạn?</label>
                    <select className="onboard-select" value={userPrefs.experience} onChange={(e) => setUserPrefs({...userPrefs, experience: e.target.value})}>
                        <option value="" disabled>Chọn số năm kinh nghiệm...</option>
                        <option value="fresher">Mới tốt nghiệp / Fresher</option>
                        <option value="junior">1 - 3 năm (Junior)</option>
                        <option value="senior">3 - 5 năm (Senior)</option>
                        <option value="manager">Trên 5 năm (Manager)</option>
                    </select>
                </div>
            </div>
        )}

        {onboardStep === 3 && (
            <div className="onboard-body slide-in-right">
                <label className="onboard-label">Mức lương mong muốn (Tháng)</label>
                <select className="onboard-select" style={{ marginBottom: '32px' }} value={userPrefs.salary} onChange={(e) => setUserPrefs({...userPrefs, salary: e.target.value})}>
                    <option value="" disabled>Chọn mức lương kỳ vọng...</option>
                    <option value="5-10">Dưới 10.000.000 VNĐ</option>
                    <option value="10-20">10.000.000 - 20.000.000 VNĐ</option>
                    <option value="20-40">20.000.000 - 40.000.000 VNĐ</option>
                    <option value="40+">Trên 40.000.000 VNĐ</option>
                    <option value="negotiable">Thỏa thuận theo năng lực</option>
                </select>
                <div className="onboard-success-box">
                    <Rocket size={40} color="#10b981" style={{ marginBottom: '16px' }} />
                    <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>Mọi thứ đã sẵn sàng!</h3>
                    <p style={{ color: '#64748b', fontSize: '14px', textAlign: 'center' }}>Hồ sơ nhu cầu của bạn đã được lưu. AI sẽ bắt đầu tìm kiếm việc làm ngay bây giờ.</p>
                </div>
            </div>
        )}

        <div className="onboard-footer">
            {onboardStep > 1 ? <button className="btn-outline-dash" onClick={() => setOnboardStep(onboardStep - 1)}><ArrowLeft size={16}/> Quay lại</button> : <div></div>}
            
            {onboardStep < 3 ? (
                <button className="btn-primary-auth" style={{ width: 'auto', padding: '12px 24px' }} disabled={onboardStep === 1 ? !userPrefs.category : !(userPrefs.location && userPrefs.experience)} onClick={() => setOnboardStep(onboardStep + 1)}>
                    Tiếp tục <ArrowRight size={16}/>
                </button>
            ) : (
                // NÚT CUỐI CÙNG GỌI HÀM handleCompleteOnboarding
                <button className="btn-primary-auth" style={{ width: 'auto', padding: '12px 24px', background: '#10b981' }} onClick={handleCompleteOnboarding} disabled={!userPrefs.salary || isSubmitting}>
                    {isSubmitting ? 'Đang lưu...' : <><Sparkles size={16}/> Bắt đầu khám phá</>}
                </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingModal;