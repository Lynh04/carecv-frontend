// src/components/Candidate/ProfileTab.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Edit2, UploadCloud, Eye, Download, Trash2, ChevronRight, Clock, CheckCircle2, Building2, Camera, Calendar, FileText, XCircle, X, User, Phone, MapPin, DollarSign, Briefcase, Target, ShieldCheck, Sparkles } from 'lucide-react';
import api from '../../api';
import { ModernITTemplate, StandardTemplate, CreativeTemplate, SolidTemplate, MinimalTemplate, ElegantTemplate } from '../CVBuilder/templates/CVTemplates';

const ProfileTab = ({ openOnboarding, userPrefs, currentUser, setCurrentUser, goToCVBuilder }) => {
  const [avatarPreview, setAvatarPreview] = useState(currentUser?.avatar_url || null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  
  const [isAllCVsModalOpen, setIsAllCVsModalOpen] = useState(false);
  const [isAllAppsModalOpen, setIsAllAppsModalOpen] = useState(false);
  
  const [myCVs, setMyCVs] = useState([]);
  const [isLoadingCV, setIsLoadingCV] = useState(true);
  const [previewCV, setPreviewCV] = useState(null);

  const [applications, setApplications] = useState([]);
  const [isLoadingApps, setIsLoadingApps] = useState(true);
  const [viewingJob, setViewingJob] = useState(null); 

  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
  const [profileData, setProfileData] = useState({
      full_name: currentUser?.full_name || '',
      phone: currentUser?.phone || ''
  });
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  useEffect(() => {
      if (currentUser?.id) {
          fetchMyCVs();
          fetchApplications();
      }
  }, [currentUser]);

  const fetchMyCVs = async () => {
      try {
          const res = await api.get(`/api/cv/list/${currentUser.id}`);
          setMyCVs(res.data);
      } catch (error) {
          console.error("Lỗi lấy danh sách CV:", error);
      } finally {
          setIsLoadingCV(false);
      }
  };

  const fetchApplications = async () => {
      try {
          const res = await api.get(`/api/candidate/applications/${currentUser.id}`);
          setApplications(res.data);
      } catch (error) {
          console.error("Lỗi lấy lịch sử ứng tuyển:", error);
      } finally {
          setIsLoadingApps(false);
      }
  };

  const handleSaveProfile = async () => {
      setIsSavingProfile(true);
      try {
          await api.put(`/api/candidate/profile/${currentUser.id}`, profileData);
          
          const updatedUser = { ...currentUser, full_name: profileData.full_name, phone: profileData.phone };
          localStorage.setItem('user', JSON.stringify(updatedUser));
          if (setCurrentUser) setCurrentUser(updatedUser);
          
          alert("Cập nhật thông tin cá nhân thành công!");
          setIsEditProfileModalOpen(false);
      } catch (error) {
          alert("Lỗi cập nhật. Vui lòng thử lại!");
      } finally {
          setIsSavingProfile(false);
      }
  };

  const handleDeleteCV = async (cvId) => {
      if (!window.confirm("Bạn có chắc chắn muốn xóa CV này?")) return;
      try {
          await api.delete(`/api/cv/delete/${cvId}`);
          setMyCVs(myCVs.filter(cv => cv.id !== cvId));
          alert("Đã xóa CV thành công!");
      } catch (error) {
          console.error("Lỗi xóa CV:", error);
          alert("Không thể xóa CV lúc này.");
      }
  };

  const handleEditCV = (cvId) => {
      localStorage.setItem('edit_cv_id', cvId);
      setPreviewCV(null); 
      if (goToCVBuilder) goToCVBuilder();
  };

  const handleAvatarClick = () => fileInputRef.current.click();
  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatarPreview(URL.createObjectURL(file));
    const formData = new FormData();
    formData.append('file', file);
    formData.append('user_id', currentUser.id);

    try {
        setIsUploading(true);
        const response = await api.post('/api/upload/avatar', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        const newAvatarUrl = response.data.avatar_url;
        const updatedUser = { ...currentUser, avatar_url: newAvatarUrl };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        if(setCurrentUser) setCurrentUser(updatedUser);
        alert("Cập nhật ảnh đại diện thành công!");
    } catch (error) {
        alert("Có lỗi xảy ra khi tải ảnh lên. Vui lòng thử lại!");
        setAvatarPreview(currentUser?.avatar_url || null);
    } finally {
        setIsUploading(false);
    }
  };

  const renderPreviewTemplate = (cv) => {
      const props = { data: cv.cv_data, themeColor: cv.theme_color, currentUser: currentUser };
      switch (cv.template_id) {
          case 'modern': return <ModernITTemplate {...props} />;
          case 'standard': return <StandardTemplate {...props} />;
          case 'creative': return <CreativeTemplate {...props} />;
          case 'solid': return <SolidTemplate {...props} />;
          case 'elegant': return <ElegantTemplate {...props} />;
          case 'minimal': return <MinimalTemplate {...props} />;
          default: return <ModernITTemplate {...props} />;
      }
  };

  const initial = profileData.full_name ? profileData.full_name.charAt(0).toUpperCase() : (currentUser?.email?.charAt(0).toUpperCase() || 'U');
  const formatDate = (dateString) => {
      if (!dateString) return 'Chưa rõ';
      const date = new Date(dateString);
      return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  };
   const calculateCompletion = () => {
      let score = 0;
      if (profileData.full_name) score += 15;
      if (profileData.phone) score += 15;
      if (avatarPreview) score += 10;
      if (userPrefs?.category) score += 15;
      if (userPrefs?.location) score += 15;
      if (userPrefs?.experience) score += 15;
      if (userPrefs?.salary) score += 15;
      return score;
  };
  const completionScore = calculateCompletion();
  return (
    <div className="profile-content fade-in-up">
      
      {/* 1. MODAL XEM TRƯỚC CV */}
      {previewCV && (
          <div className="template-modal-overlay" style={{ zIndex: 9999, cursor: 'pointer' }} onClick={() => setPreviewCV(null)}>
              <div className="template-modal-card fade-in-up" style={{ width: '850px', maxWidth: '95%', height: '90vh', display: 'flex', flexDirection: 'column', padding: 0, cursor: 'default' }} onClick={(e) => e.stopPropagation()}>
                  <div className="template-modal-header" style={{ padding: '16px 24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
                      <h2 className="template-modal-title" style={{ margin: 0, fontSize: '18px' }}><Eye size={20} color="#2563eb" style={{ marginRight: '8px' }}/> Bản xem trước: {previewCV.cv_name}</h2>
                      <button onClick={() => setPreviewCV(null)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}><X size={20} color="#64748b"/></button>
                  </div>
                  <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#94a3b8', padding: '32px 0', textAlign: 'center' }}>
                      <div style={{ width: '794px', minHeight: '1123px', margin: '0 auto', backgroundColor: 'white', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', textAlign: 'left' }}>
                          {renderPreviewTemplate(previewCV)}
                      </div>
                  </div>
                  <div style={{ padding: '16px 24px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end', gap: '12px', backgroundColor: '#f8fafc' }}>
                      <button className="btn-outline-dash" onClick={() => handleEditCV(previewCV.id)}>
                          <Edit2 size={16} style={{ marginRight: '6px' }}/> Chỉnh sửa CV này
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* 2. MODAL SỬA THÔNG TIN CÁ NHÂN */}
      {isEditProfileModalOpen && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.8)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <div className="fade-in-up" style={{ width: '450px', background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                      <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 800 }}>Chỉnh sửa thông tin</h2>
                      <button onClick={() => setIsEditProfileModalOpen(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}><X size={20} color="#64748b" /></button>
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Họ và Tên</label>
                      <div style={{ position: 'relative' }}>
                          <User size={16} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}/>
                          <input type="text" value={profileData.full_name} onChange={(e) => setProfileData({...profileData, full_name: e.target.value})} style={{ width: '100%', padding: '12px 12px 12px 36px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }} />
                      </div>
                  </div>
                  <div style={{ marginBottom: '24px' }}>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Số điện thoại</label>
                      <div style={{ position: 'relative' }}>
                          <Phone size={16} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}/>
                          <input type="text" value={profileData.phone} onChange={(e) => setProfileData({...profileData, phone: e.target.value})} style={{ width: '100%', padding: '12px 12px 12px 36px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }} />
                      </div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                      <button onClick={() => setIsEditProfileModalOpen(false)} style={{ padding: '10px 16px', background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>Hủy</button>
                      <button onClick={handleSaveProfile} disabled={isSavingProfile} style={{ padding: '10px 24px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', opacity: isSavingProfile ? 0.7 : 1 }}>{isSavingProfile ? 'Đang lưu...' : 'Lưu thay đổi'}</button>
                  </div>
              </div>
          </div>
      )}

      {/* 3. MODAL XEM TẤT CẢ CV (CÓ THANH CUỘN) */}
      {isAllCVsModalOpen && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.8)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
              <div className="fade-in-up" style={{ width: '700px', maxWidth: '100%', maxHeight: '85vh', background: 'white', borderRadius: '20px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                      <div>
                          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>Tất cả CV đã tạo ({myCVs.length})</h2>
                          <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#64748b' }}>Quản lý toàn bộ danh sách hồ sơ của bạn</p>
                      </div>
                      <button onClick={() => setIsAllCVsModalOpen(false)} style={{ background: 'white', border: '1px solid #e2e8f0', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}>
                          <X size={18} color="#64748b" />
                      </button>
                  </div>
                  <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
                      <div className="generated-cv-list">
                          {myCVs.map(cv => (
                              <div key={cv.id} className="generated-cv-item" style={{ marginBottom: '12px' }}>
                                  <div className="cv-item-icon" style={{ backgroundColor: cv.theme_color + '20' }}><FileText size={24} color={cv.theme_color} /></div>
                                  <div className="cv-item-info">
                                      <h4 className="cv-item-title">{cv.cv_name.toLowerCase().endsWith('.pdf') ? cv.cv_name : `${cv.cv_name}.pdf`}</h4>
                                      <p className="cv-item-meta">Mẫu: {cv.template_id.toUpperCase()} <span className="dot-separator">•</span> Cập nhật: {formatDate(cv.updated_at)}</p>
                                  </div>
                                  <div className="cv-item-actions">
                                      <button className="btn-cv-action" title="Xem trước" onClick={() => setPreviewCV(cv)}><Eye size={18} color="#2563eb" /></button>
                                      <button className="btn-cv-action btn-danger" title="Xóa" onClick={() => handleDeleteCV(cv.id)}><Trash2 size={18} /></button>
                                  </div>
                              </div>
                          ))}
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* 4. MODAL XEM TẤT CẢ LỊCH SỬ ỨNG TUYỂN */}
      {isAllAppsModalOpen && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.8)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
              <div className="fade-in-up" style={{ width: '750px', maxWidth: '100%', maxHeight: '85vh', background: 'white', borderRadius: '20px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                      <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>Toàn bộ lịch sử ứng tuyển ({applications.length})</h2>
                      <button onClick={() => setIsAllAppsModalOpen(false)} style={{ background: 'white', border: '1px solid #e2e8f0', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                          <X size={18} color="#64748b" />
                      </button>
                  </div>
                  <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
                      <div className="tracking-list-premium">
                          {applications.map((app) => {
                              let statusConfig = { bg: '#fffbeb', color: '#d97706', text: 'Chờ duyệt', icon: Clock };
                              if (app.status === 'approved') statusConfig = { bg: '#ecfdf5', color: '#16a34a', text: 'Mời phỏng vấn', icon: CheckCircle2 };
                              if (app.status === 'rejected') statusConfig = { bg: '#fef2f2', color: '#dc2626', text: 'Từ chối', icon: XCircle };
                              const StatusIcon = statusConfig.icon;
                              return (
                                  <div key={app.id} className="tracking-item-premium" onClick={() => { setViewingJob(app.job); setIsAllAppsModalOpen(false); }} style={{ cursor: 'pointer', marginBottom: '12px' }}>
                                      <div className="tracking-info">
                                          <h4 className="tracking-job-title">{app.job.title}</h4>
                                          <p className="tracking-company-date"><Building2 size={14} /> {app.job.company} • Nộp: {formatDate(app.applied_at)}</p>
                                      </div>
                                      <div className="tracking-status">
                                          <span className="status-badge-premium" style={{ background: statusConfig.bg, color: statusConfig.color }}>
                                              <StatusIcon size={14} /> {statusConfig.text}
                                          </span>
                                      </div>
                                  </div>
                              );
                          })}
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* 5. MODAL XEM CHI TIẾT CÔNG VIỆC ĐÃ ỨNG TUYỂN */}
      {viewingJob && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.8)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
             <div className="fade-in-up" style={{ width: '900px', height: '85vh', background: '#f8fafc', borderRadius: '24px', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
                <button onClick={() => setViewingJob(null)} style={{ position: 'absolute', top: '24px', right: '32px', background: 'white', border: 'none', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10, boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                    <X size={20} color="#64748b" />
                </button>
                <div style={{ flex: 1, overflowY: 'auto' }}>
                    <div style={{ height: '140px', background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}></div>
                    <div style={{ padding: '0 40px 40px 40px', marginTop: '-40px' }}>
                        <div style={{ background: 'white', padding: '32px', borderRadius: '20px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', marginBottom: '24px', border: '1px solid #e2e8f0' }}>
                            <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                                {viewingJob.avatar_url ? (
                                    <img src={viewingJob.avatar_url} alt="Logo" style={{ width: '80px', height: '80px', borderRadius: '16px', objectFit: 'cover', border: '4px solid white', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', marginTop: '-10px', background: 'white' }} />
                                ) : (
                                    <div style={{ width: '80px', height: '80px', borderRadius: '16px', background: '#e0e7ff', color: '#3730a3', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold', border: '4px solid white', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', marginTop: '-10px' }}>
                                        {viewingJob.company.charAt(0).toUpperCase()}
                                    </div>
                                )}
                                <div style={{ flex: 1 }}>
                                    <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>{viewingJob.title}</h1>
                                    <p style={{ fontSize: '15px', color: '#475569', margin: '0 0 16px 0', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}><Building2 size={16} /> {viewingJob.company}</p>
                                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                        <span style={{ background: '#f1f5f9', padding: '8px 14px', borderRadius: '10px', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', color: '#475569' }}><MapPin size={16} color="#64748b" /> {viewingJob.location}</span>
                                        <span style={{ background: '#ecfdf5', padding: '8px 14px', borderRadius: '10px', fontSize: '14px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', color: '#059669' }}><DollarSign size={16} color="#10b981" /> {viewingJob.salary_range || 'Thỏa thuận'}</span>
                                        <span style={{ background: '#eff6ff', padding: '8px 14px', borderRadius: '10px', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', color: '#1d4ed8' }}><Briefcase size={16} color="#3b82f6" /> {viewingJob.job_type}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={{ background: 'white', padding: '32px', borderRadius: '20px', border: '1px solid #e2e8f0' }}>
                            <div style={{ marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}><Target size={18} color="#2563eb" /> Mô tả công việc</h3>
                                <div style={{ fontSize: '14px', color: '#334155', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{viewingJob.description}</div>
                            </div>
                            <div style={{ marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}><ShieldCheck size={18} color="#d97706" /> Yêu cầu ứng viên</h3>
                                <div style={{ fontSize: '14px', color: '#334155', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{viewingJob.requirements}</div>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}><Sparkles size={18} color="#059669" /> Quyền lợi</h3>
                                <div style={{ fontSize: '14px', color: '#334155', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{viewingJob.benefits}</div>
                            </div>
                        </div>
                    </div>
                </div>
             </div>
          </div>
      )}

      {/* ======================= GIAO DIỆN CHÍNH ======================= */}
      <div className="page-header">
        <h1 className="page-title">Hồ sơ cá nhân & Quản lý CV</h1>
      </div>

      <div className="profile-grid-premium">
        
        {/* CỘT TRÁI: THÔNG TIN CÁ NHÂN */}
        <div className="profile-left-col">
          <div className="user-profile-card">
            <div className="user-avatar-premium group" onClick={handleAvatarClick} title="Nhấn để đổi ảnh đại diện">
              {isUploading ? ( <span className="avatar-text" style={{ fontSize: '14px' }}>Đang tải...</span> ) 
              : avatarPreview ? ( <img src={avatarPreview} alt="Avatar" className="avatar-image-full" /> ) 
              : ( <span className="avatar-text">{initial}</span> )}
              <div className="avatar-upload-overlay"><Camera size={24} color="white" /></div>
              <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={handleAvatarChange} />
            </div>
            
            <h2 className="user-name-premium">{profileData.full_name || 'Chưa cập nhật tên'}</h2>
            <p className="user-email-premium">{currentUser?.email}</p>
            <p className="user-email-premium" style={{marginTop: '-4px'}}>{profileData.phone ? profileData.phone : 'Chưa cập nhật SĐT'}</p>

            <div className="user-join-date"><Calendar size={14} /> Thành viên từ: {formatDate(currentUser?.created_at)}</div>
            
            {/* ĐÃ THAY THẾ BẰNG BIẾN completionScore CHẠY ĐỘNG */}
            <div className="profile-completion">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
                  <span style={{ fontWeight: 600, color: '#475569' }}>Độ hoàn thiện hồ sơ</span>
                  <span style={{ color: completionScore === 100 ? '#10b981' : '#2563eb', fontWeight: 700 }}>
                      {completionScore}%
                  </span>
              </div>
              <div className="progress-bar-bg">
                  <div 
                      className="progress-bar-fill" 
                      style={{ 
                          width: `${completionScore}%`, 
                          background: completionScore === 100 ? '#10b981' : '#2563eb', // Đầy 100% thì đổi sang màu xanh lá
                          transition: 'width 0.8s ease-in-out' // Hiệu ứng chạy mượt mà
                      }}>
                  </div>
              </div>
            </div>

            <button className="btn-outline-dash" style={{ width: '100%', marginTop: '24px' }} onClick={() => setIsEditProfileModalOpen(true)}>
                Chỉnh sửa cá nhân
            </button>
            <Link to="/cai-dat-tai-khoan" className="btn-outline-dash" style={{ width: '100%', marginTop: '12px', textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}>
                Cài đặt tài khoản
            </Link>
          </div>

          <div className="preferences-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 className="card-title-sm" style={{ margin: 0 }}>Nhu cầu công việc</h3>
                <button className="btn-text-link" style={{ fontSize: '13px' }} onClick={openOnboarding}><Edit2 size={14} style={{ marginRight: '4px' }}/> Sửa đổi</button>
            </div>
            <div className="pref-display-list">
                <div className="pref-display-item"><span className="pref-label">Ngành nghề:</span><span className="pref-value">{userPrefs.category || 'Chưa cập nhật'}</span></div>
                <div className="pref-display-item"><span className="pref-label">Địa điểm:</span><span className="pref-value">{userPrefs.location || 'Chưa cập nhật'}</span></div>
                <div className="pref-display-item"><span className="pref-label">Kinh nghiệm:</span><span className="pref-value">{userPrefs.experience === 'fresher' ? 'Fresher' : userPrefs.experience === 'junior' ? '1-3 năm' : userPrefs.experience === 'senior' ? '3-5 năm' : userPrefs.experience === 'manager' ? 'Trên 5 năm' : 'Chưa cập nhật'}</span></div>
                <div className="pref-display-item"><span className="pref-label">Mức lương:</span><span className="pref-value text-green" style={{ fontWeight: 700 }}>{userPrefs.salary ? `${userPrefs.salary} Triệu VNĐ` : 'Thỏa thuận'}</span></div>
            </div>
          </div>
        </div>

        {/* CỘT PHẢI: QUẢN LÝ CV & LỊCH SỬ ỨNG TUYỂN */}
        <div className="profile-right-col">
            
          {/* ----- PHẦN 1: QUẢN LÝ CV ----- */}
          <div className="generated-cv-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid #e2e8f0', paddingBottom: '16px' }}>
                <h2 className="card-title-lg" style={{ borderBottom: 'none', paddingBottom: 0, marginBottom: 0 }}>CV đã tạo từ AI Builder</h2>
                {myCVs.length > 5 && (
                    <button 
                        onClick={() => setIsAllCVsModalOpen(true)}
                        className="btn-text-link" 
                        style={{ fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', background: 'transparent', border: 'none', cursor: 'pointer', color: '#2563eb', padding: 0 }}
                    >
                        Xem tất cả ({myCVs.length}) <ChevronRight size={14} />
                    </button>
                )}
            </div>
            
            <div className="generated-cv-list">
                {isLoadingCV ? (
                    <div style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>Đang tải danh sách CV...</div>
                ) : myCVs.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>Bạn chưa lưu CV nào. Hãy tạo CV mới ngay nhé!</div>
                ) : (
                    myCVs.slice(0, 5).map(cv => (
                        <div key={cv.id} className="generated-cv-item">
                            <div className="cv-item-icon" style={{ backgroundColor: cv.theme_color + '20' }}><FileText size={24} color={cv.theme_color} /></div>
                            <div className="cv-item-info">
                                <h4 className="cv-item-title">{cv.cv_name.toLowerCase().endsWith('.pdf') ? cv.cv_name : `${cv.cv_name}.pdf`}</h4>
                                <p className="cv-item-meta">Mẫu: {cv.template_id.toUpperCase()} <span className="dot-separator">•</span> Cập nhật: {formatDate(cv.updated_at)}</p>
                            </div>
                            <div className="cv-item-actions">
                                <button className="btn-cv-action" title="Xem trước" onClick={() => setPreviewCV(cv)}><Eye size={18} color="#2563eb" /></button>
                                <button className="btn-cv-action btn-danger" title="Xóa" onClick={() => handleDeleteCV(cv.id)}><Trash2 size={18} /></button>
                            </div>
                        </div>
                    ))
                )}
            </div>
          </div>

          {/* ----- PHẦN 2: LỊCH SỬ ỨNG TUYỂN ----- */}
          <div className="application-tracking-card" style={{ marginTop: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid #e2e8f0', paddingBottom: '16px' }}>
                <h2 className="card-title-lg" style={{ borderBottom: 'none', paddingBottom: 0, marginBottom: 0 }}>Lịch sử ứng tuyển</h2>
                {/* NÚT XEM TẤT CẢ (LỊCH SỬ) ĐÃ ĐƯỢC THÊM */}
                {applications.length > 3 && (
                    <button 
                        onClick={() => setIsAllAppsModalOpen(true)}
                        className="btn-text-link" 
                        style={{ fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', background: 'transparent', border: 'none', cursor: 'pointer', color: '#2563eb', padding: 0 }}
                    >
                        Xem tất cả ({applications.length}) <ChevronRight size={14} />
                    </button>
                )}
            </div>
            
            <div className="tracking-list-premium">
              {isLoadingApps ? (
                  <div style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>Đang tải lịch sử ứng tuyển...</div>
              ) : applications.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '30px 20px', color: '#64748b', background: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
                      Bạn chưa ứng tuyển công việc nào.
                  </div>
              ) : (
                  // ĐÃ THÊM HÀM SLICE(0, 3) ĐỂ GIỚI HẠN 3 MỤC
                  applications.slice(0, 3).map((app) => {
                    let statusConfig = { bg: '#fffbeb', color: '#d97706', text: 'Chờ duyệt', icon: Clock };
                    if (app.status === 'approved') statusConfig = { bg: '#ecfdf5', color: '#16a34a', text: 'Mời phỏng vấn', icon: CheckCircle2 };
                    if (app.status === 'rejected') statusConfig = { bg: '#fef2f2', color: '#dc2626', text: 'Từ chối', icon: XCircle };
                    
                    const StatusIcon = statusConfig.icon;
                    return (
                      <div 
                        key={app.id} 
                        className="tracking-item-premium" 
                        onClick={() => setViewingJob(app.job)} 
                        style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                      >
                        <div className="tracking-info">
                          <h4 className="tracking-job-title" style={{ color: '#0f172a', transition: 'color 0.2s' }} onMouseOver={(e)=>e.target.style.color='#2563eb'} onMouseOut={(e)=>e.target.style.color='#0f172a'}>{app.job.title}</h4>
                          <p className="tracking-company-date">
                              <Building2 size={14} /> {app.job.company} 
                              <span className="dot-separator">•</span> Nộp: {formatDate(app.applied_at)}
                          </p>
                        </div>
                        <div className="tracking-status">
                          <span className="status-badge-premium" style={{ background: statusConfig.bg, color: statusConfig.color, display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <StatusIcon size={14} /> {statusConfig.text}
                          </span>
                        </div>
                      </div>
                    );
                  })
              )}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default ProfileTab;