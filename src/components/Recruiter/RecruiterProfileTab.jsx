import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import { Camera, Building2, MapPin, Globe, Phone, FileText, Save } from 'lucide-react';

const RecruiterProfileTab = ({ currentUser, setCurrentUser }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    company_name: currentUser?.full_name || '',
    phone: currentUser?.phone || '',
    address: currentUser?.address || '',
    website: currentUser?.website || '',
    industry: currentUser?.industry || '',
    description: currentUser?.description || ''
  });

  const handleAvatarClick = () => fileInputRef.current.click();

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const uploadData = new FormData();
    uploadData.append('file', file);
    uploadData.append('user_id', currentUser.id);

    try {
        setIsUploading(true);
        const response = await api.post('/api/upload/avatar', uploadData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        const updatedUser = { ...currentUser, avatar_url: response.data.avatar_url };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setCurrentUser(updatedUser);
        alert("Cập nhật logo thành công!");
    } catch (error) {
        alert("Có lỗi xảy ra khi tải ảnh lên.");
    } finally {
        setIsUploading(false);
    }
  };

  const handleSaveProfile = async () => {
      setIsSaving(true);
      try {
          await api.post('/api/recruiter/profile', {
              user_id: currentUser.id,
              ...formData
          });
          const updatedUser = { ...currentUser, full_name: formData.company_name, ...formData };
          localStorage.setItem('user', JSON.stringify(updatedUser));
          setCurrentUser(updatedUser);
          alert("Lưu thông tin doanh nghiệp thành công!");
      } catch (error) {
          alert("Lưu thất bại. Vui lòng thử lại!");
      } finally {
          setIsSaving(false);
      }
  };

  const initial = formData.company_name ? formData.company_name.charAt(0).toUpperCase() : 'B';
  const formatDate = (dateString) => {
      if (!dateString) return 'Chưa rõ';
      const date = new Date(dateString);
      return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto 80px', padding: '0 20px', animation: 'fadeIn 0.5s ease-out' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>Hồ sơ Doanh nghiệp</h1>
        <p style={{ color: '#64748b' }}>Cập nhật thông tin công ty để thu hút những ứng viên tốt nhất.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px' }}>
        <div style={{ background: 'white', padding: '32px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.03)', height: 'fit-content', textAlign: 'center' }}>
            <div 
                onClick={handleAvatarClick} 
                style={{ width: '120px', height: '120px', borderRadius: '20px', margin: '0 auto 24px', cursor: 'pointer', position: 'relative', overflow: 'hidden', border: '2px dashed #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}
            >
                {isUploading ? (
                    <span style={{ fontSize: '13px', color: '#64748b' }}>Đang tải...</span>
                ) : currentUser?.avatar_url ? (
                    <img src={currentUser.avatar_url} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                    <span style={{ fontSize: '40px', fontWeight: 800, color: '#1e3a8a' }}>{initial}</span>
                )}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(0,0,0,0.5)', padding: '8px', display: 'flex', justifyContent: 'center', opacity: 0, transition: 'opacity 0.2s', ':hover': { opacity: 1 } }}>
                    <Camera color="white" size={18} />
                </div>
                <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={handleAvatarChange} />
            </div>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>{formData.company_name || 'Tên doanh nghiệp'}</h2>
            <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '24px' }}>{currentUser?.email}</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', fontSize: '13px', color: '#64748b', background: '#f1f5f9', padding: '10px', borderRadius: '8px' }}>
                Tham gia từ: <strong>{formatDate(currentUser?.created_at)}</strong>
            </div>
            <Link to="/cai-dat-tai-khoan" style={{ display: 'inline-block', width: '100%', marginTop: '16px', padding: '12px', background: '#f1f5f9', color: '#475569', textDecoration: 'none', borderRadius: '8px', textAlign: 'center', fontWeight: 600, transition: 'all 0.2s' }}>
                Cài đặt tài khoản
            </Link>
        </div>

        <div style={{ background: 'white', padding: '32px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #f1f5f9' }}>
                <Building2 size={24} color="#1e3a8a" />
                <h3 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>Thông tin chi tiết</h3>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Tên doanh nghiệp</label>
                    <input type="text" value={formData.company_name} onChange={e => setFormData({...formData, company_name: e.target.value})} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '14px' }} />
                </div>
                <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Số điện thoại liên hệ</label>
                    <div style={{ position: 'relative' }}>
                        <Phone size={16} color="#94a3b8" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                        <input type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} style={{ width: '100%', padding: '12px 16px 12px 40px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '14px' }} />
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Lĩnh vực / Ngành nghề</label>
                    <input type="text" value={formData.industry} onChange={e => setFormData({...formData, industry: e.target.value})} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '14px' }} placeholder="VD: Công nghệ thông tin..." />
                </div>
                <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Website công ty</label>
                    <div style={{ position: 'relative' }}>
                        <Globe size={16} color="#94a3b8" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                        <input type="text" value={formData.website} onChange={e => setFormData({...formData, website: e.target.value})} style={{ width: '100%', padding: '12px 16px 12px 40px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '14px' }} placeholder="https://" />
                    </div>
                </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Địa chỉ trụ sở</label>
                <div style={{ position: 'relative' }}>
                    <MapPin size={16} color="#94a3b8" style={{ position: 'absolute', left: '16px', top: '16px' }} />
                    <textarea value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} rows="2" style={{ width: '100%', padding: '12px 16px 12px 40px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '14px', resize: 'vertical' }}></textarea>
                </div>
            </div>

            <div style={{ marginBottom: '32px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Giới thiệu về doanh nghiệp</label>
                <div style={{ position: 'relative' }}>
                    <FileText size={16} color="#94a3b8" style={{ position: 'absolute', left: '16px', top: '16px' }} />
                    <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows="5" style={{ width: '100%', padding: '12px 16px 12px 40px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '14px', resize: 'vertical' }} placeholder="Mô tả ngắn gọn quy mô, văn hóa và môi trường làm việc..."></textarea>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={handleSaveProfile} disabled={isSaving} style={{ background: '#1e3a8a', color: 'white', border: 'none', padding: '14px 28px', borderRadius: '10px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', opacity: isSaving ? 0.7 : 1 }}>
                    <Save size={18} /> {isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterProfileTab;