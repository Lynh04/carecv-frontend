// src/pages/CandidateHome.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCircle, LogOut, Settings, BrainCircuit, ChevronDown, FileText } from 'lucide-react';
import './CandidateHome.css';

import DashboardTab from '../../components/Candidate/DashboardTab';
import ProfileTab from '../../components/Candidate/ProfileTab';
import OnboardingModal from '../../components/Candidate/OnboardingModal';
import CVBuilder from '../../components/CVBuilder/CVBuilder';
import FindJobTab from '../../components/Candidate/FindJobTab';

const CandidateHome = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [userPrefs, setUserPrefs] = useState({ category: '', location: '', salary: '', experience: '' });

  // STATE CHO DROPDOWN
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/dang-nhap');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setCurrentUser(parsedUser);

    if (parsedUser.is_onboarded === false) {
      setShowOnboarding(true);
    } else {
      setUserPrefs({
        category: parsedUser.category || '',
        location: parsedUser.location || '',
        experience: parsedUser.experience || '',
        salary: parsedUser.salary || ''
      });
    }
  }, [navigate]);

  // Click ra ngoài để đóng dropdown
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

  if (!currentUser) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', color: '#2563eb', fontWeight: 600 }}>Đang tải dữ liệu CareCV...</div>;

  const initial = currentUser.full_name ? currentUser.full_name.charAt(0).toUpperCase() : 'U';
  const displayName = currentUser.full_name || currentUser.email.split('@')[0];

  return (
    <div className="dashboard-layout" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#f4f6f8' }}>
      {showOnboarding && <OnboardingModal userPrefs={userPrefs} setUserPrefs={setUserPrefs} closeModal={() => setShowOnboarding(false)} />}

      {/* ==========================================
          NAVBAR MỚI CHUẨN SAAS (DARK BLUE)
          ========================================== */}
      <nav style={{ 
          background: '#0f4a9f', // Màu xanh đậm giống trong ảnh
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
        
        {/* Lô-gô Code tay (Không dùng ảnh) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => setActiveTab('dashboard')}>
          <BrainCircuit size={40} color="#60a5fa" strokeWidth={1.5} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '28px', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.5px' }}>CareCV</span>
            <span style={{ fontSize: '10px', fontWeight: 600, color: '#93c5fd', letterSpacing: '1.5px', marginTop: '4px' }}>AI-POWERED PORTAL</span>
          </div>
        </div>

        {/* Các Tab căn giữa (Có hiệu ứng gạch chân) */}
        <div style={{ display: 'flex', gap: '32px', height: '100%' }}>
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'cv', label: 'Builder CV' },
            { id: 'jobs', label: 'Việc Làm' },
            { id: 'profile', label: 'Hồ sơ của tôi' }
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

        {/* Menu User dạng Pill (Badge) */}
        <div className="user-dropdown-container" ref={dropdownRef} style={{ position: 'relative' }}>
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
              <img
                src={currentUser.avatar_url}
                alt="Avatar"
                style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
              />
            ) : (
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '14px' }}>
                  {initial}
              </div>
            )}
            <span style={{ fontSize: '14px', fontWeight: 600 }}>{displayName}</span>
            <ChevronDown size={16} color="#93c5fd" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
          </div>

          {/* Menu sổ xuống (Giữ nguyên style cũ nhưng làm đẹp hơn) */}
          {isDropdownOpen && (
            <div className="user-dropdown-menu" style={{ position: 'absolute', top: 'calc(100% + 12px)', right: 0, background: 'white', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0', width: '240px', padding: '8px', zIndex: 100 }}>
              <div style={{ padding: '12px', borderBottom: '1px solid #e2e8f0', marginBottom: '8px' }}>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{currentUser.full_name || 'Người dùng CareCV'}</span>
                <span style={{ fontSize: '12px', color: '#64748b', display: 'block', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{currentUser.email}</span>
              </div>
              
              <button className="dropdown-item" onClick={() => { setActiveTab('profile'); setIsDropdownOpen(false); }} style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '10px 12px', border: 'none', background: 'transparent', textAlign: 'left', cursor: 'pointer', borderRadius: '8px', color: '#475569', fontSize: '14px', fontWeight: 500 }} onMouseOver={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#2563eb' }} onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#475569' }}>
                <UserCircle size={18} /> Hồ sơ cá nhân
              </button>
              
              <button className="dropdown-item" onClick={() => { setActiveTab('cv'); setIsDropdownOpen(false); }} style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '10px 12px', border: 'none', background: 'transparent', textAlign: 'left', cursor: 'pointer', borderRadius: '8px', color: '#475569', fontSize: '14px', fontWeight: 500 }} onMouseOver={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#2563eb' }} onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#475569' }}>
                <FileText size={18} /> Quản lý CV
              </button>
              
              <button className="dropdown-item" onClick={() => alert('Chức năng cài đặt đang phát triển')} style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '10px 12px', border: 'none', background: 'transparent', textAlign: 'left', cursor: 'pointer', borderRadius: '8px', color: '#475569', fontSize: '14px', fontWeight: 500 }} onMouseOver={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#2563eb' }} onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#475569' }}>
                <Settings size={18} /> Cài đặt tài khoản
              </button>
              
              <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '10px 12px', border: 'none', textAlign: 'left', cursor: 'pointer', borderRadius: '8px', color: '#ef4444', fontSize: '14px', fontWeight: 600, borderTop: '1px solid #e2e8f0', marginTop: '4px', paddingTop: '12px', background: 'transparent' }} onMouseOver={(e) => { e.currentTarget.style.background = '#fef2f2' }} onMouseOut={(e) => { e.currentTarget.style.background = 'transparent' }}>
                <LogOut size={18} /> Đăng xuất
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* ==========================================
          VÙNG HIỂN THỊ NỘI DUNG (MAIN CONTENT)
          ========================================== */}
      <main className="dashboard-main-area" style={{ filter: showOnboarding ? 'blur(8px)' : 'none', pointerEvents: showOnboarding ? 'none' : 'auto', flex: 1 }}>
        {activeTab === 'dashboard' && <DashboardTab goToJobs={() => setActiveTab('jobs')} currentUser={currentUser} goToCVBuilder={() => setActiveTab('cv')} />}
        {activeTab === 'jobs' && <FindJobTab currentUser={currentUser} goToCVBuilder={() => setActiveTab('cv')} />}
        {activeTab === 'profile' && <ProfileTab openOnboarding={() => setShowOnboarding(true)} userPrefs={userPrefs} currentUser={currentUser} goToCVBuilder={() => setActiveTab('cv')} />}
        {activeTab === 'cv' && <CVBuilder currentUser={currentUser} />}
      </main>
      
    </div>
  );
};

export default CandidateHome;