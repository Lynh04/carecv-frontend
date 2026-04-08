import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, LogOut, Building, BrainCircuit, ChevronDown } from 'lucide-react';
import './RecruiterHome.css';

import RecruiterDashboardTab from '../../components/Recruiter/RecruiterDashboardTab';
import RecruiterJobsTab from '../../components/Recruiter/RecruiterJobsTab';
import RecruiterCandidatesTab from '../../components/Recruiter/RecruiterCandidatesTab';
import RecruiterProfileTab from '../../components/Recruiter/RecruiterProfileTab';

const RecruiterHome = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentUser, setCurrentUser] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/dang-nhap');
      return;
    }
    setCurrentUser(JSON.parse(userData));
  }, [navigate]);

  useEffect(() => {
    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsDropdownOpen(false);
        }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/dang-nhap');
  };

  if (!currentUser) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', color: '#1e3a8a', fontWeight: 600 }}>Đang tải dữ liệu Doanh nghiệp...</div>;

  const displayName = currentUser.full_name || currentUser.email.split('@')[0];
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div className="home-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#f4f6f8' }}>
      
      {/* ==========================================
          NAVBAR MỚI CHUẨN SAAS DÀNH CHO DOANH NGHIỆP
          ========================================== */}
      <nav style={{ 
          background: '#0f4a9f', // Màu xanh đậm đồng bộ thương hiệu
          color: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 32px',
          height: '72px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          position: 'sticky',
          top: 0,
          zIndex: 1000
      }}>
        
        {/* Lô-gô Business Portal */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => setActiveTab('dashboard')}>
          <BrainCircuit size={40} color="#60a5fa" strokeWidth={1.5} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '28px', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.5px' }}>CareCV</span>
            <span style={{ fontSize: '10px', fontWeight: 600, color: '#93c5fd', letterSpacing: '1.5px', marginTop: '4px' }}>BUSINESS PORTAL</span>
          </div>
        </div>

        {/* Các Tab điều hướng căn giữa */}
        <div style={{ display: 'flex', gap: '32px', height: '100%' }}>
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'candidates', label: 'Quản lý Ứng viên' },
            { id: 'jobs', label: 'Tin tuyển dụng' }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: activeTab === tab.id ? '#ffffff' : '#93c5fd',
                fontSize: '15px',
                fontWeight: activeTab === tab.id ? 700 : 500,
                cursor: 'pointer',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                height: '100%',
                transition: 'color 0.2s'
              }}
              onMouseOver={(e) => { if(activeTab !== tab.id) e.currentTarget.style.color = '#ffffff' }}
              onMouseOut={(e) => { if(activeTab !== tab.id) e.currentTarget.style.color = '#93c5fd' }}
            >
              {tab.label}
              {/* Thanh gạch chân khi active */}
              {activeTab === tab.id && (
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: '#ffffff', borderRadius: '3px 3px 0 0' }}></div>
              )}
            </button>
          ))}
        </div>

        {/* Cụm User & Notification bên phải */}
        <div className="nav-user-actions" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          
          <button style={{ background: 'rgba(255,255,255,0.1)', border: 'none', width: '38px', height: '38px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', transition: '0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'} onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}>
              <Bell size={18} />
          </button>

          {/* Menu User dạng Pill (Badge) */}
          <div style={{ position: 'relative' }} ref={dropdownRef}>
            <div 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
              style={{ 
                  display: 'flex', alignItems: 'center', gap: '10px', 
                  padding: '6px 16px 6px 6px', 
                  border: '1px solid rgba(255,255,255,0.2)', 
                  borderRadius: '30px', 
                  cursor: 'pointer',
                  background: isDropdownOpen ? 'rgba(255,255,255,0.1)' : 'transparent',
                  transition: 'background 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseOut={(e) => { if(!isDropdownOpen) e.currentTarget.style.background = 'transparent' }}
            >
                {currentUser.avatar_url ? (
                    <img src={currentUser.avatar_url} alt="Avatar" style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
                ) : (
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#3b82f6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 800 }}>
                        {initial}
                    </div>
                )}
                <span style={{ fontSize: '14px', fontWeight: 600 }}>{displayName}</span>
                <ChevronDown size={16} color="#93c5fd" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
            </div>

            {/* Menu sổ xuống */}
            {isDropdownOpen && (
                <div style={{ position: 'absolute', right: 0, top: 'calc(100% + 12px)', width: '240px', background: 'white', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0', zIndex: 100, overflow: 'hidden', animation: 'fadeIn 0.2s ease-out' }}>
                    <div style={{ padding: '16px', borderBottom: '1px solid #f1f5f9', background: '#f8fafc' }}>
                        <div style={{ fontWeight: 800, fontSize: '15px', color: '#0f172a', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{currentUser.full_name || 'Tài khoản Doanh nghiệp'}</div>
                        <div style={{ fontSize: '12px', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{currentUser.email}</div>
                    </div>
                    <div style={{ padding: '8px' }}>
                        <button onClick={() => { setActiveTab('profile'); setIsDropdownOpen(false); }} style={{ width: '100%', padding: '10px 12px', background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', borderRadius: '8px', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '12px', color: '#475569', transition: '0.2s' }} onMouseOver={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#1e3a8a' }} onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#475569' }}>
                            <Building size={18} /> Hồ sơ công ty
                        </button>
                        <button onClick={handleLogout} style={{ width: '100%', padding: '10px 12px', background: 'transparent', color: '#ef4444', border: 'none', borderTop: '1px solid #e2e8f0', textAlign: 'left', cursor: 'pointer', borderRadius: '8px', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px', paddingTop: '12px', transition: '0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = '#fef2f2'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                            <LogOut size={18} /> Đăng xuất
                        </button>
                    </div>
                </div>
            )}
          </div>
        </div>
      </nav>

      {/* ==========================================
          VÙNG HIỂN THỊ NỘI DUNG TỪNG TAB
          ========================================== */}
      <main style={{ flex: 1, position: 'relative' }}>
          {activeTab === 'dashboard' && <RecruiterDashboardTab currentUser={currentUser} goToJobs={() => setActiveTab('jobs')} goToCandidates={() => setActiveTab('candidates')} />}  
          {activeTab === 'jobs' && <RecruiterJobsTab currentUser={currentUser} goToCandidates={() => setActiveTab('candidates')} />}
          {activeTab === 'candidates' && <RecruiterCandidatesTab currentUser={currentUser} />}
          {activeTab === 'profile' && <RecruiterProfileTab currentUser={currentUser} setCurrentUser={setCurrentUser} />}
      </main>

      <footer style={{ textAlign: 'center', padding: '32px', background: 'transparent', marginTop: 'auto' }}>
         <p style={{ margin: '0 auto', fontSize: '14px', color: '#94a3b8', fontWeight: 500 }}>
             © {new Date().getFullYear()} CareCV Business. Đồ án Capstone 2 - Đại học Duy Tân.
         </p>
      </footer>
      
      {/* CSS Animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
};

export default RecruiterHome;