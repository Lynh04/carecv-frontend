// src/components/Candidate/DashboardTab.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BrainCircuit, Briefcase, CheckCircle2, TrendingUp, ChevronRight, MapPin, DollarSign, Clock, Sparkles, Building2, X, Send, Bookmark, Target, ShieldCheck, Flame, ArrowRight, Activity, Loader2 } from 'lucide-react';

const DashboardTab = ({ goToJobs, currentUser, goToCVBuilder }) => {
  const [dashboardData, setDashboardData] = useState({
    stats: { total_applied: 0, interviews: 0, cv_score: 92 },
    recommendations: []
  });
  
  // STATES CHO MODAL CHÍNH
  const [allJobs, setAllJobs] = useState([]); 
  const [myCVs, setMyCVs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedCvId, setSelectedCvId] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // STATES ỨNG TUYỂN & HOẠT ĐỘNG
  const [applyMethod, setApplyMethod] = useState('system');
  const [uploadFile, setUploadFile] = useState(null);
  const [recentActivities, setRecentActivities] = useState([]);
  const [allApplications, setAllApplications] = useState([]); // Lưu toàn bộ lịch sử ứng tuyển

  // STATES CHO MODAL THỐNG KÊ
  const [isAppliedModalOpen, setIsAppliedModalOpen] = useState(false);
  const [isInterviewModalOpen, setIsInterviewModalOpen] = useState(false);

  useEffect(() => {
    if (currentUser?.id) {
      fetchDashboardData();
      fetchMyCVs();
      fetchAllJobsDetail();
      fetchApplications();
    }
  }, [currentUser]);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get(`http://127.0.0.1:8000/api/candidate/${currentUser.id}/dashboard`);
      setDashboardData(res.data);
    } catch (error) {
      console.error("Lỗi lấy dữ liệu dashboard:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAllJobsDetail = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:8000/api/jobs/public');
      const data = Array.isArray(res.data) ? res.data : (res.data?.data || []);
      setAllJobs(data);
    } catch (error) {
      console.error("Lỗi lấy danh sách việc làm:", error);
    }
  };

  const fetchMyCVs = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/api/cv/list/${currentUser.id}`);
      setMyCVs(res.data || []);
    } catch (error) {
      console.error("Lỗi lấy danh sách CV:", error);
    }
  };

  const fetchApplications = async () => {
    try {
        const res = await axios.get(`http://127.0.0.1:8000/api/candidate/applications/${currentUser.id}`);
        setAllApplications(res.data);
        setRecentActivities(res.data.slice(0, 5)); // Cắt 5 cái mới nhất cho Timeline
    } catch (error) {
        console.error("Lỗi lấy hoạt động:", error);
    }
  };

  const handleOpenJobDetails = (jobId) => {
    const fullJobDetail = allJobs.find(j => j.id === jobId);
    const partialJob = dashboardData.recommendations.find(j => j.id === jobId);
    
    if (fullJobDetail) {
      setSelectedJob({ ...fullJobDetail, matchScore: partialJob?.matchScore });
    } else {
      setSelectedJob(partialJob);
    }
  };

  const handleApply = async () => {
    setIsApplying(true);
    try {
        if (applyMethod === 'system') {
            if (!selectedCvId) return alert("Vui lòng chọn 1 bản CV để ứng tuyển!");
            await axios.post('http://127.0.0.1:8000/api/jobs/apply', {
                job_id: selectedJob.id, 
                candidate_id: currentUser.id, 
                cv_id: parseInt(selectedCvId)
            });
        } else {
            if (!uploadFile) return alert("Vui lòng chọn file PDF để tải lên!");
            const formData = new FormData();
            formData.append('job_id', selectedJob.id);
            formData.append('candidate_id', currentUser.id);
            formData.append('file', uploadFile);

            await axios.post('http://127.0.0.1:8000/api/jobs/apply-pdf', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
        }
        
        alert("Ứng tuyển thành công! Nhà tuyển dụng sẽ sớm liên hệ với bạn.");
        setIsApplyModalOpen(false);
        setSelectedJob(null);
        setUploadFile(null); 
        fetchApplications(); // Load lại lịch sử
        fetchDashboardData(); // Load lại số lượng
    } catch (error) {
        alert(error.response?.data?.detail || "Có lỗi xảy ra khi ứng tuyển.");
    } finally {
        setIsApplying(false);
    }
  };

  const getTimeAgo = (dateString) => {
      if (!dateString) return 'Vừa xong';
      const date = new Date(dateString);
      const today = new Date();
      date.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);
      const diffTime = today - date;
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) return 'Hôm nay';
      if (diffDays === 1) return 'Hôm qua';
      if (diffDays <= 7) return `${diffDays} ngày trước`;
      return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Vừa xong';
    const d = new Date(dateString);
    return `${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
  };

  // Hàm tạo Huy hiệu trạng thái ứng tuyển
  const getStatusBadge = (status) => {
    switch(status?.toLowerCase()) {
        case 'pending': return <span style={{background: '#fef3c7', color: '#d97706', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700}}>Đang chờ duyệt</span>;
        case 'reviewed': return <span style={{background: '#eff6ff', color: '#2563eb', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700}}>Đã xem CV</span>;
        case 'interview': return <span style={{background: '#ecfdf5', color: '#10b981', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700}}>Được gọi Phỏng vấn</span>;
        case 'rejected': return <span style={{background: '#fef2f2', color: '#ef4444', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700}}>Đã từ chối</span>;
        default: return <span style={{background: '#f1f5f9', color: '#64748b', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700}}>{status || 'Đang xử lý'}</span>;
    }
  };

  return (
    <div style={{ background: '#f4f6f8', minHeight: '100vh', padding: '32px 0', fontFamily: 'Inter, sans-serif' }}>
      <div className="fade-in-up" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* HERO BANNER */}
        <div style={{ 
            background: 'linear-gradient(105deg, #0f172a 0%, #1e3a8a 50%, #2563eb 100%)', 
            borderRadius: '16px', 
            padding: '32px 40px', 
            color: 'white', 
            position: 'relative', 
            overflow: 'hidden', 
            marginBottom: '24px', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            boxShadow: '0 10px 30px -10px rgba(37,99,235,0.4)'
        }}>
          <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', filter: 'blur(30px)' }}></div>
          
          <div style={{ zIndex: 1 }}>
            <h1 style={{ fontSize: '24px', fontWeight: 800, margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>
                Chào mừng trở lại, <span style={{ color: '#60a5fa' }}>{currentUser?.full_name || currentUser?.email?.split('@')[0]}</span>! 👋
            </h1>
            <p style={{ fontSize: '15px', color: '#cbd5e1', margin: 0, fontWeight: 500 }}>
                Hồ sơ của bạn đang thuộc top <strong style={{ color: '#fff', background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '4px' }}>15%</strong> ứng viên tiềm năng nhất tuần này.
            </p>
          </div>
          
          <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', padding: '12px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', zIndex: 1 }}>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BrainCircuit size={24} color="#60a5fa" />
                <span className="pulse-dot" style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, background: '#10b981', borderRadius: '50%' }}></span>
            </div>
            <span style={{ fontWeight: 600, fontSize: '14px', color: '#f8fafc' }}>CareCV AI Đang Bật</span>
          </div>
        </div>

        {/* LAYOUT 2 CỘT */}
        <div style={{ display: 'grid', gridTemplateColumns: '2.3fr 1fr', gap: '24px' }}>
            
            {/* CỘT TRÁI */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                
                {/* THỐNG KÊ (CÓ THỂ CLICK) */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                    
                    {/* THẺ ĐÃ ỨNG TUYỂN */}
                    <div className="stat-pro-card" style={{ cursor: 'pointer' }} onClick={() => setIsAppliedModalOpen(true)}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <div style={{ background: '#eff6ff', padding: '14px', borderRadius: '12px', color: '#2563eb' }}><Briefcase size={24} /></div>
                            <div>
                                <p style={{ fontSize: '13px', color: '#64748b', fontWeight: 600, margin: '0 0 4px 0', textTransform: 'uppercase' }}>Đã ứng tuyển</p>
                                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                                    {isLoading ? '...' : dashboardData.stats.total_applied}
                                </h3>
                            </div>
                        </div>
                    </div>
                    
                    {/* THẺ GỌI PHỎNG VẤN */}
                    <div className="stat-pro-card" style={{ cursor: 'pointer' }} onClick={() => setIsInterviewModalOpen(true)}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <div style={{ background: '#ecfdf5', padding: '14px', borderRadius: '12px', color: '#10b981' }}><CheckCircle2 size={24} /></div>
                            <div>
                                <p style={{ fontSize: '13px', color: '#64748b', fontWeight: 600, margin: '0 0 4px 0', textTransform: 'uppercase' }}>Gọi phỏng vấn</p>
                                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                                    {isLoading ? '...' : dashboardData.stats.interviews}
                                </h3>
                            </div>
                        </div>
                    </div>

                    <div className="stat-pro-card" style={{ borderBottom: '4px solid #8b5cf6' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <div style={{ background: '#f3e8ff', padding: '14px', borderRadius: '12px', color: '#8b5cf6' }}><Sparkles size={24} /></div>
                            <div>
                                <p style={{ fontSize: '13px', color: '#64748b', fontWeight: 600, margin: '0 0 4px 0', textTransform: 'uppercase' }}>Điểm CV AI</p>
                                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                                    {isLoading ? '...' : dashboardData.stats.cv_score} <span style={{ fontSize: '14px', color: '#94a3b8', fontWeight: 500 }}>/100</span>
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>

                {/* JOB RECOMMENDATIONS */}
                <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                    <div style={{ padding: '20px 24px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
                        <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Flame size={20} color="#ef4444" fill="#ef4444" /> Việc làm tốt nhất dành cho bạn
                        </h2>
                        <button onClick={goToJobs} style={{ background: 'transparent', border: 'none', color: '#2563eb', fontWeight: 600, fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            Xem tất cả <ArrowRight size={16} />
                        </button>
                    </div>

                    <div style={{ padding: '24px' }}>
                        {isLoading ? (
                            <div style={{ padding: '40px 0', textAlign: 'center' }}>
                                <Loader2 size={32} color="#2563eb" style={{ animation: 'spin 1.5s linear infinite', margin: '0 auto 16px' }}/>
                                <p style={{ color: '#64748b', fontSize: '14px' }}>AI đang phân tích độ phù hợp...</p>
                            </div>
                        ) : dashboardData.recommendations.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '40px', background: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
                                <Target size={40} color="#94a3b8" style={{ margin: '0 auto 12px' }} />
                                <h3 style={{ fontSize: '16px', color: '#334155', margin: '0 0 8px' }}>Chưa có việc làm phù hợp</h3>
                                <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>Hãy hoàn thiện CV để AI gợi ý chính xác hơn.</p>
                            </div>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                {dashboardData.recommendations.map((job) => (
                                    <div 
                                        key={job.id} 
                                        className="job-card-topcv"
                                        onClick={() => handleOpenJobDetails(job.id)} 
                                    >
                                        <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
                                            <div style={{ width: '60px', height: '60px', borderRadius: '8px', border: '1px solid #f1f5f9', overflow: 'hidden', flexShrink: 0, background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                {job.avatar_url ? (
                                                    <img src={job.avatar_url} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                ) : (
                                                    <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#94a3b8' }}>{job.company.charAt(0)}</span>
                                                )}
                                            </div>
                                            <div style={{ flex: 1, minWidth: 0 }}>
                                                <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', margin: '0 0 6px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', transition: 'color 0.2s' }} className="job-title-hover">{job.title}</h3>
                                                <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 8px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{job.company}</p>
                                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                                    <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '12px', padding: '2px 8px', borderRadius: '4px', fontWeight: 500 }}>{job.location}</span>
                                                    <span style={{ background: '#ecfdf5', color: '#059669', fontSize: '12px', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>{job.salary}</span>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#eff6ff', color: '#2563eb', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>
                                                <Sparkles size={12} fill="#2563eb" /> Match: {job.matchScore}%
                                            </div>
                                            <button className="btn-apply-topcv" onClick={(e) => { e.stopPropagation(); handleOpenJobDetails(job.id); setIsApplyModalOpen(true); }}>
                                                Ứng tuyển
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* CỘT PHẢI (SIDEBAR) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                
                {/* HOẠT ĐỘNG GẦN ĐÂY */}
                <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', margin: '0 0 20px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Activity size={18} color="#f59e0b" /> Hoạt động gần đây
                    </h3>
                    
                    {recentActivities.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '20px 0', color: '#94a3b8', fontSize: '13px' }}>
                            Chưa có hoạt động nào.
                        </div>
                    ) : (
                        <div className="timeline-container">
                            {recentActivities.map((app, index) => (
                                <div key={index} className="timeline-item">
                                    <div className="timeline-dot"></div>
                                    {index !== recentActivities.length - 1 && <div className="timeline-line"></div>}
                                    <div className="timeline-content">
                                        <p style={{ fontSize: '13px', color: '#334155', margin: '0 0 4px 0', lineHeight: 1.4 }}>
                                            Đã nộp CV vào <span style={{ fontWeight: 600, color: '#0f172a' }}>{app.job.title}</span>
                                        </p>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ fontSize: '12px', color: '#64748b' }}>{app.job.company}</span>
                                            <span style={{ fontSize: '11px', color: '#94a3b8', background: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>
                                                {getTimeAgo(app.applied_at)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* GỢI Ý NÂNG CẤP (NÚT BẤM SANG BUILDER) */}
                <div style={{ background: 'linear-gradient(135deg, #fdf4ff 0%, #f3e8ff 100%)', borderRadius: '16px', border: '1px solid #e9d5ff', padding: '24px', textAlign: 'center' }}>
                    <div style={{ background: 'white', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', boxShadow: '0 4px 10px rgba(139, 92, 246, 0.1)' }}>
                        <TrendingUp size={24} color="#8b5cf6" />
                    </div>
                    <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#4c1d95', margin: '0 0 8px 0' }}>Nâng cấp CV Chuẩn AI</h3>
                    <p style={{ fontSize: '13px', color: '#6b21a8', margin: '0 0 16px 0', lineHeight: 1.5 }}>
                        Chỉnh sửa CV của bạn ngay để tăng 40% cơ hội được nhà tuyển dụng chú ý.
                    </p>
                    <button 
                        onClick={goToCVBuilder} 
                        style={{ background: '#8b5cf6', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', width: '100%', boxShadow: '0 4px 10px rgba(139, 92, 246, 0.3)', transition: 'background 0.2s' }}
                        onMouseOver={(e) => e.currentTarget.style.background = '#7c3aed'}
                        onMouseOut={(e) => e.currentTarget.style.background = '#8b5cf6'}
                    >
                        Cập nhật CV
                    </button>
                </div>

            </div>
        </div>
      </div>

      {/* ==========================================
          CÁC MODAL THỐNG KÊ CHI TIẾT
          ========================================== */}

      {/* MODAL 1: DANH SÁCH ĐÃ ỨNG TUYỂN */}
      {isAppliedModalOpen && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
              <div className="fade-in-up" style={{ width: '100%', maxWidth: '700px', background: 'white', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', display: 'flex', flexDirection: 'column', maxHeight: '85vh' }}>
                  <div style={{ padding: '24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
                      <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Briefcase size={22} color="#2563eb"/> Lịch sử đã ứng tuyển
                      </h2>
                      <button onClick={() => setIsAppliedModalOpen(false)} style={{ background: '#e2e8f0', border: 'none', cursor: 'pointer', color: '#64748b', padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = '#cbd5e1'} onMouseOut={(e) => e.currentTarget.style.background = '#e2e8f0'}>
                          <X size={18} />
                      </button>
                  </div>
                  <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
                      {allApplications.length === 0 ? (
                          <div style={{ textAlign: 'center', padding: '60px 0' }}>
                              <Briefcase size={48} color="#cbd5e1" style={{ margin: '0 auto 16px' }}/>
                              <p style={{ color: '#64748b', fontSize: '15px' }}>Bạn chưa nộp hồ sơ vào công việc nào.</p>
                          </div>
                      ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                              {allApplications.map(app => (
                                  <div key={app.id} style={{ border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                      <div>
                                          <h4 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>{app.job.title}</h4>
                                          <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: '#64748b', fontWeight: 500 }}>
                                              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Building2 size={14}/> {app.job.company}</span>
                                              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={14}/> {formatDate(app.applied_at)}</span>
                                          </div>
                                      </div>
                                      <div>{getStatusBadge(app.status)}</div>
                                  </div>
                              ))}
                          </div>
                      )}
                  </div>
              </div>
          </div>
      )}

      {/* MODAL 2: DANH SÁCH GỌI PHỎNG VẤN */}
      {isInterviewModalOpen && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
              <div className="fade-in-up" style={{ width: '100%', maxWidth: '700px', background: 'white', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', display: 'flex', flexDirection: 'column', maxHeight: '85vh' }}>
                  <div style={{ padding: '24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
                      <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <CheckCircle2 size={22} color="#10b981"/> Lịch hẹn phỏng vấn
                      </h2>
                      <button onClick={() => setIsInterviewModalOpen(false)} style={{ background: '#e2e8f0', border: 'none', cursor: 'pointer', color: '#64748b', padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = '#cbd5e1'} onMouseOut={(e) => e.currentTarget.style.background = '#e2e8f0'}>
                          <X size={18} />
                      </button>
                  </div>
                  <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
                      {allApplications.filter(app => app.status === 'interview').length === 0 ? (
                          <div style={{ textAlign: 'center', padding: '60px 0' }}>
                              <CheckCircle2 size={48} color="#cbd5e1" style={{ margin: '0 auto 16px' }}/>
                              <p style={{ color: '#64748b', fontSize: '15px' }}>Bạn chưa có lịch hẹn phỏng vấn nào ở thời điểm hiện tại.</p>
                          </div>
                      ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                              {allApplications.filter(app => app.status === 'interview').map(app => (
                                  <div key={app.id} style={{ border: '1px solid #bbf7d0', borderRadius: '16px', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f0fdf4' }}>
                                      <div>
                                          <h4 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: 700, color: '#065f46' }}>{app.job.title}</h4>
                                          <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: '#047857', fontWeight: 500 }}>
                                              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Building2 size={14}/> {app.job.company}</span>
                                              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={14}/> Đã hẹn lịch</span>
                                          </div>
                                      </div>
                                      <div>{getStatusBadge(app.status)}</div>
                                  </div>
                              ))}
                          </div>
                      )}
                  </div>
              </div>
          </div>
      )}

      {/* ==========================================
          MODAL CHI TIẾT CÔNG VIỆC & NỘP CV (Giữ Nguyên)
          ========================================== */}
      {selectedJob && !isApplyModalOpen && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
              <div className="fade-in-up" style={{ width: '1100px', height: '90vh', background: '#f8fafc', borderRadius: '24px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', position: 'relative' }}>
                  
                  <button onClick={() => setSelectedJob(null)} style={{ position: 'absolute', top: '24px', right: '32px', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(4px)', border: 'none', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10, boxShadow: '0 4px 6px rgba(0,0,0,0.1)', transition: 'all 0.2s' }}>
                      <X size={20} color="#64748b" />
                  </button>

                  <div style={{ flex: 1, overflowY: 'auto' }}>
                      <div style={{ height: '160px', background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)', position: 'relative' }}>
                          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1, backgroundImage: 'radial-gradient(circle at 20px 20px, white 2px, transparent 0)', backgroundSize: '40px 40px' }}></div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px', padding: '0 40px 40px 40px', marginTop: '-50px' }}>
                          
                          <div>
                              <div style={{ background: 'white', padding: '32px', borderRadius: '20px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', marginBottom: '24px', border: '1px solid #e2e8f0', position: 'relative' }}>
                                  <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                                      {selectedJob.avatar_url ? (
                                          <img src={selectedJob.avatar_url} alt="Logo" style={{ width: '80px', height: '80px', borderRadius: '16px', objectFit: 'cover', border: '4px solid white', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', marginTop: '-10px', background: 'white' }} />
                                      ) : (
                                          <div style={{ width: '80px', height: '80px', borderRadius: '16px', background: '#e0e7ff', color: '#3730a3', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold', border: '4px solid white', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', marginTop: '-10px' }}>
                                              {(selectedJob.company || selectedJob.company_name || 'C').charAt(0).toUpperCase()}
                                          </div>
                                      )}
                                      <div style={{ flex: 1 }}>
                                          <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0', lineHeight: 1.3 }}>{selectedJob.title}</h1>
                                          <p style={{ fontSize: '15px', color: '#475569', margin: '0 0 16px 0', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
                                              <Building2 size={16} /> {selectedJob.company || selectedJob.company_name || 'Công ty đối tác'}
                                          </p>
                                          
                                          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                              <span style={{ background: '#f1f5f9', padding: '8px 14px', borderRadius: '10px', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', color: '#475569' }}><MapPin size={16} color="#64748b" /> {selectedJob.location}</span>
                                              <span style={{ background: '#ecfdf5', padding: '8px 14px', borderRadius: '10px', fontSize: '14px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', color: '#059669' }}><DollarSign size={16} color="#10b981" /> {selectedJob.salary_range || selectedJob.salary || 'Thỏa thuận'}</span>
                                              <span style={{ background: '#eff6ff', padding: '8px 14px', borderRadius: '10px', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', color: '#1d4ed8' }}><Briefcase size={16} color="#3b82f6" /> {selectedJob.job_type || selectedJob.type || 'Full-time'}</span>
                                          </div>
                                      </div>
                                  </div>
                              </div>

                              <div style={{ background: 'white', padding: '32px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
                                  <div style={{ marginBottom: '32px' }}>
                                      <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                          <div style={{ background: '#eff6ff', padding: '6px', borderRadius: '8px' }}><Target size={20} color="#2563eb" /></div>
                                          Mô tả công việc
                                      </h3>
                                      <div style={{ fontSize: '15px', color: '#334155', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{selectedJob.description || 'Chưa có thông tin'}</div>
                                  </div>

                                  <div style={{ marginBottom: '32px' }}>
                                      <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                          <div style={{ background: '#fef3c7', padding: '6px', borderRadius: '8px' }}><ShieldCheck size={20} color="#d97706" /></div>
                                          Yêu cầu ứng viên
                                      </h3>
                                      <div style={{ fontSize: '15px', color: '#334155', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{selectedJob.requirements || 'Chưa có thông tin'}</div>
                                  </div>

                                  <div>
                                      <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                          <div style={{ background: '#ecfdf5', padding: '6px', borderRadius: '8px' }}><Sparkles size={20} color="#059669" /></div>
                                          Quyền lợi được hưởng
                                      </h3>
                                      <div style={{ fontSize: '15px', color: '#334155', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{selectedJob.benefits || 'Chưa có thông tin'}</div>
                                  </div>
                              </div>
                          </div>

                          <div>
                              <div style={{ position: 'sticky', top: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                  
                                  <div style={{ background: 'white', padding: '28px 24px', borderRadius: '20px', border: '1px solid #bfdbfe', boxShadow: '0 10px 25px -5px rgba(59,130,246,0.1)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)' }}></div>
                                      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                                          <div style={{ background: '#eff6ff', padding: '10px', borderRadius: '12px' }}>
                                              <BrainCircuit size={28} color="#2563eb" />
                                          </div>
                                      </div>
                                      <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>Đánh giá Độ Phù Hợp</h3>
                                      <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 20px 0' }}>Bởi CareCV AI Engine</p>

                                      {selectedJob.matchScore ? (
                                          <>
                                              <div style={{ width: '120px', height: '120px', borderRadius: '50%', border: '8px solid #eff6ff', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white', position: 'relative', boxShadow: 'inset 0 4px 6px rgba(0,0,0,0.05)' }}>
                                                  <span style={{ fontSize: '32px', fontWeight: 800, color: '#2563eb' }}>{selectedJob.matchScore}%</span>
                                                  <svg style={{ position: 'absolute', top: '-8px', left: '-8px', width: '120px', height: '120px', transform: 'rotate(-90deg)' }}>
                                                      <circle cx="60" cy="60" r="56" fill="transparent" stroke="#3b82f6" strokeWidth="8" strokeDasharray="351" strokeDashoffset={351 - (351 * selectedJob.matchScore) / 100} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease-out' }} />
                                                  </svg>
                                              </div>
                                              <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '12px', fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
                                                  <span style={{ color: '#059669', fontWeight: 'bold' }}>✓</span> Kỹ năng chuyên môn khớp tốt.<br/>
                                                  <span style={{ color: '#059669', fontWeight: 'bold' }}>✓</span> Kinh nghiệm phù hợp yêu cầu.
                                              </div>
                                          </>
                                      ) : (
                                          <div style={{ background: '#f8fafc', padding: '20px 12px', borderRadius: '12px', fontSize: '13px', color: '#475569', lineHeight: 1.5, border: '1px dashed #cbd5e1' }}>
                                              <span style={{ display: 'block', fontSize: '24px', marginBottom: '8px' }}>🤖</span>
                                              Ứng tuyển bằng CV của bạn trên hệ thống để AI tự động chấm điểm phù hợp nhé!
                                          </div>
                                      )}
                                  </div>

                                  <button 
                                      onClick={() => setIsApplyModalOpen(true)}
                                      style={{ width: '100%', background: '#1e3a8a', color: 'white', padding: '16px', borderRadius: '16px', border: 'none', fontSize: '16px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: '0 10px 15px -3px rgba(30, 58, 138, 0.3)', transition: 'transform 0.2s' }}
                                      onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                                      onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                                  >
                                      ỨNG TUYỂN NGAY <Send size={18} />
                                  </button>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      )}

      {isApplyModalOpen && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.8)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
              <div className="fade-in-up" style={{ width: '100%', maxWidth: '550px', background: 'white', borderRadius: '20px', padding: '32px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                      <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 800, color: '#0f172a' }}>Nộp hồ sơ ứng tuyển</h2>
                      <button onClick={() => setIsApplyModalOpen(false)} style={{ background: '#f1f5f9', border: 'none', cursor: 'pointer', color: '#64748b', padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <X size={20} />
                      </button>
                  </div>
                  
                  <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '24px' }}>
                      <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', fontWeight: 600 }}>Công việc đang chọn</div>
                      <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '16px', marginBottom: '4px' }}>{selectedJob?.title || 'Chưa cập nhật'}</div>
                      <div style={{ fontSize: '14px', color: '#475569', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Building2 size={14} /> {selectedJob?.company || selectedJob?.company_name || 'Công ty đối tác'}
                      </div>
                  </div>

                  <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                      <button 
                          onClick={() => setApplyMethod('system')}
                          style={{ flex: 1, padding: '12px', borderRadius: '10px', border: applyMethod === 'system' ? '2px solid #2563eb' : '1px solid #cbd5e1', background: applyMethod === 'system' ? '#eff6ff' : 'white', color: applyMethod === 'system' ? '#1e3a8a' : '#475569', fontWeight: 600, cursor: 'pointer', transition: '0.2s' }}
                      >
                          Dùng CV trên hệ thống
                      </button>
                      <button 
                          onClick={() => setApplyMethod('upload')}
                          style={{ flex: 1, padding: '12px', borderRadius: '10px', border: applyMethod === 'upload' ? '2px solid #2563eb' : '1px solid #cbd5e1', background: applyMethod === 'upload' ? '#eff6ff' : 'white', color: applyMethod === 'upload' ? '#1e3a8a' : '#475569', fontWeight: 600, cursor: 'pointer', transition: '0.2s' }}
                      >
                          Tải lên PDF từ máy
                      </button>
                  </div>

                  {applyMethod === 'system' ? (
                      <>
                          <label style={{ display: 'block', fontSize: '15px', fontWeight: 700, marginBottom: '12px', color: '#334155' }}>
                              Chọn CV từ hệ thống CareCV của bạn:
                          </label>
                          <select 
                              value={selectedCvId} 
                              onChange={(e) => setSelectedCvId(e.target.value)}
                              style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', outline: 'none', fontSize: '15px', marginBottom: '24px', cursor: 'pointer', background: 'white', color: '#0f172a', fontWeight: 500 }}
                          >
                              <option value="" disabled>-- Vui lòng chọn 1 bản CV --</option>
                              {myCVs.map(cv => (
                                  <option key={cv.id} value={cv.id}>{cv.cv_name}</option>
                              ))}
                          </select>
                      </>
                  ) : (
                      <div style={{ marginBottom: '24px' }}>
                          <label style={{ display: 'block', fontSize: '15px', fontWeight: 700, marginBottom: '12px', color: '#334155' }}>
                              Tải lên file CV của bạn (Chỉ chấp nhận PDF):
                          </label>
                          <div style={{ border: '2px dashed #cbd5e1', borderRadius: '12px', padding: '32px 20px', textAlign: 'center', background: '#f8fafc', position: 'relative', overflow: 'hidden' }}>
                              <input 
                                  type="file" 
                                  accept=".pdf" 
                                  onChange={(e) => setUploadFile(e.target.files[0])}
                                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer', zIndex: 10 }}
                              />
                              <div style={{ color: '#2563eb', marginBottom: '12px', display: 'flex', justifyContent: 'center' }}>
                                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                              </div>
                              {uploadFile ? (
                                  <div>
                                      <div style={{ fontWeight: 700, color: '#059669', fontSize: '15px' }}>Đã tải lên thành công:</div>
                                      <div style={{ color: '#0f172a', marginTop: '4px' }}>{uploadFile.name}</div>
                                  </div>
                              ) : (
                                  <div style={{ color: '#64748b', fontWeight: 500, fontSize: '14px' }}>Kéo thả file PDF vào đây hoặc nhấn để chọn file từ máy tính</div>
                              )}
                          </div>
                      </div>
                  )}

                  <button 
                      onClick={handleApply} 
                      disabled={isApplying || (applyMethod === 'system' && !selectedCvId) || (applyMethod === 'upload' && !uploadFile)}
                      style={{ 
                          width: '100%', background: '#10b981', color: 'white', border: 'none', 
                          padding: '16px', borderRadius: '12px', 
                          cursor: (isApplying || (applyMethod === 'system' && !selectedCvId) || (applyMethod === 'upload' && !uploadFile)) ? 'not-allowed' : 'pointer', 
                          fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', 
                          fontSize: '16px', opacity: (isApplying || (applyMethod === 'system' && !selectedCvId) || (applyMethod === 'upload' && !uploadFile)) ? 0.6 : 1,
                          boxShadow: '0 4px 10px rgba(16, 185, 129, 0.2)', transition: '0.2s'
                      }}
                  >
                      <Send size={20} /> {isApplying ? 'Đang xử lý...' : 'Xác nhận Nộp CV'}
                  </button>
              </div>
          </div>
      )}

      {/* ==========================================
          STYLES (CSS CHẠY NỀN CHO ANIMATION & HOVER)
          ========================================== */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse-ring {
            0% { transform: scale(0.8); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
            70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
            100% { transform: scale(0.8); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }
        .pulse-dot { animation: pulse-ring 2s infinite; }
        
        .stat-pro-card {
            background: white;
            padding: 24px;
            border-radius: 16px;
            border: 1px solid #e2e8f0;
            box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02);
            transition: transform 0.2s, box-shadow 0.2s;
        }
        .stat-pro-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05);
            border-color: #cbd5e1;
        }

        .job-card-topcv {
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 20px;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .job-card-topcv:hover {
            border-color: #2563eb;
            box-shadow: 0 10px 20px -5px rgba(37,99,235,0.15);
            transform: translateY(-2px);
        }
        .job-card-topcv:hover .job-title-hover {
            color: #2563eb !important;
        }
        .btn-apply-topcv {
            background: #f1f5f9;
            color: #475569;
            border: none;
            padding: 8px 16px;
            border-radius: 6px;
            font-weight: 600;
            font-size: 13px;
            cursor: pointer;
            transition: all 0.2s;
        }
        .job-card-topcv:hover .btn-apply-topcv {
            background: #2563eb;
            color: white;
        }

        .timeline-container {
            display: flex;
            flex-direction: column;
            gap: 16px;
            position: relative;
        }
        .timeline-item {
            position: relative;
            padding-left: 20px;
        }
        .timeline-dot {
            position: absolute;
            left: 0;
            top: 6px;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #2563eb;
            box-shadow: 0 0 0 3px #eff6ff;
        }
        .timeline-line {
            position: absolute;
            left: 3.5px;
            top: 20px;
            bottom: -16px;
            width: 1px;
            background: #e2e8f0;
        }
        .timeline-content {
            background: #f8fafc;
            padding: 12px;
            border-radius: 8px;
            border: 1px solid #f1f5f9;
        }
      `}} />
    </div>
  );
};

export default DashboardTab;