import React, { useState } from 'react';
import logoCareCV from '../assets/Logo.jpg';
import { 
  Shield, LayoutDashboard, ShieldCheck, FileSearch, Users, FileText, Settings, 
  Search, Eye, Check, X, LogOut, Building2, Plus, Upload, MoreHorizontal, 
  Clock, AlertTriangle, TrendingUp, Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  // State quản lý tab đang hiển thị (Mặc định là Dashboard)
  const [activeTab, setActiveTab] = useState('dashboard');

  // ===================== GIAO DIỆN 1: DASHBOARD (TỔNG QUAN) =====================
  const renderDashboard = () => (
    <>
      <header className="admin-header">
        <h1 className="admin-title">Dashboard</h1>
        <p className="admin-subtitle">Overview of your recruitment platform</p>
      </header>

      {/* Thẻ thống kê */}
      <div className="admin-stats-row" style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}>
        <div className="admin-stat-box">
          <div className="admin-stat-icon" style={{color: '#10b981'}}><Building2 size={24} /></div>
          <div className="admin-stat-content"><h3>156</h3><p>Total<br/>Recruiters</p></div>
        </div>
        <div className="admin-stat-box">
          <div className="admin-stat-icon" style={{color: '#fbbf24'}}><Clock size={24} /></div>
          <div className="admin-stat-content"><h3>12</h3><p>Pending<br/>Approvals</p></div>
        </div>
        <div className="admin-stat-box">
          <div className="admin-stat-icon" style={{color: '#38bdf8'}}><Users size={24} /></div>
          <div className="admin-stat-content"><h3>3,847</h3><p>Total<br/>Candidates</p></div>
        </div>
        <div className="admin-stat-box">
          <div className="admin-stat-icon" style={{color: '#10b981'}}><FileText size={24} /></div>
          <div className="admin-stat-content"><h3>489</h3><p>Job<br/>Postings</p></div>
        </div>
        <div className="admin-stat-box">
          <div className="admin-stat-icon" style={{color: '#ef4444'}}><AlertTriangle size={24} /></div>
          <div className="admin-stat-content"><h3>5</h3><p>Flagged<br/>Posts</p></div>
        </div>
        <div className="admin-stat-box">
          <div className="admin-stat-icon" style={{color: '#38bdf8'}}><TrendingUp size={24} /></div>
          <div className="admin-stat-content"><h3>12,847</h3><p>Total<br/>Applications</p></div>
        </div>
      </div>

      <div className="admin-dashboard-grid">
        {/* Biểu đồ (Mô phỏng bằng CSS) */}
        <div className="admin-card">
          <div className="admin-card-title"><Activity size={20} color="#10b981" /> Weekly Activity Overview</div>
          <div className="admin-chart-area">
             <p style={{color: '#71717a', fontSize: '14px'}}>[ Biểu đồ hoạt động hệ thống ]</p>
          </div>
        </div>

        {/* Hoạt động gần đây */}
        <div className="admin-card">
          <div className="admin-card-title"><Clock size={20} color="#10b981" /> Recent Activity</div>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon" style={{background: 'rgba(251,191,36,0.1)', color: '#fbbf24'}}><Building2 size={16} /></div>
              <div>
                <p className="activity-text">New recruiter registration:<br/><strong>TechViet Solutions</strong></p>
                <p className="activity-time">5 minutes ago</p>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon" style={{background: 'rgba(239,68,68,0.1)', color: '#ef4444'}}><AlertTriangle size={16} /></div>
              <div>
                <p className="activity-text">Job posting flagged for review:<br/>"URGENT!!! Work from home $$$"</p>
                <p className="activity-time">12 minutes ago</p>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon" style={{background: 'rgba(56,189,248,0.1)', color: '#38bdf8'}}><Users size={16} /></div>
              <div>
                <p className="activity-text">New candidate registered:<br/>Hoang Minh Tuan</p>
                <p className="activity-time">25 minutes ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  // ===================== GIAO DIỆN 2: RECRUITER APPROVAL (Trang cũ) =====================
  const renderRecruiterApproval = () => (
    <>
      <header className="admin-header">
        <h1 className="admin-title">Recruiter Approval</h1>
        <p className="admin-subtitle">Verify business information and manage recruiter accounts</p>
      </header>

      <div className="admin-card">
        <div className="admin-card-header">
          <div className="admin-card-title"><Building2 size={20} color="#10b981" /> All Recruiters</div>
          <div className="admin-search">
            <Search size={16} /> <input type="text" placeholder="Search recruiters..." />
          </div>
        </div>

        <table className="admin-table">
          <thead>
            <tr><th>Company</th><th>Contact</th><th>Industry</th><th>Registration</th><th>Status</th><th style={{textAlign: 'right'}}>Actions</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><div className="td-company">TechViet Solutions</div><div className="td-sub">hr@techviet.com</div></td>
              <td><div className="td-company">Nguyen Van A</div><div className="td-sub">0901234567</div></td>
              <td>Technology</td><td>15/3/2024</td><td><span className="admin-badge pending">Pending</span></td>
              <td>
                <div className="admin-actions">
                  <button className="admin-btn-icon view"><Eye size={18} /></button>
                  <button className="admin-btn-icon approve"><Check size={18} /></button>
                  <button className="admin-btn-icon reject"><X size={18} /></button>
                </div>
              </td>
            </tr>
            <tr>
              <td><div className="td-company">Global Finance Corp</div><div className="td-sub">recruitment@global...</div></td>
              <td><div className="td-company">Tran Thi B</div><div className="td-sub">0912345678</div></td>
              <td>Finance</td><td>14/3/2024</td><td><span className="admin-badge pending">Pending</span></td>
              <td>
                <div className="admin-actions">
                  <button className="admin-btn-icon view"><Eye size={18} /></button>
                  <button className="admin-btn-icon approve"><Check size={18} /></button>
                  <button className="admin-btn-icon reject"><X size={18} /></button>
                </div>
              </td>
            </tr>
            <tr>
              <td><div className="td-company">Healthcare Plus</div><div className="td-sub">jobs@healthcareplus.vn</div></td>
              <td><div className="td-company">Le Van C</div><div className="td-sub">0923456789</div></td>
              <td>Healthcare</td><td>10/3/2024</td><td><span className="admin-badge approved">Approved</span></td>
              <td><div className="admin-actions"><button className="admin-btn-icon view"><Eye size={18} /></button></div></td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );

  // ===================== GIAO DIỆN 3: USER MANAGEMENT =====================
  const renderUserManagement = () => (
    <>
      <header className="admin-header">
        <h1 className="admin-title">User Management</h1>
        <p className="admin-subtitle">Manage candidate accounts, add new users, and monitor activity</p>
      </header>

      <div className="admin-card">
        <div className="admin-card-header">
          <div className="admin-card-title"><Users size={20} color="#10b981" /> Candidate Management</div>
          <div className="admin-header-actions">
            <button className="btn-green"><Plus size={16} /> Add Candidate</button>
            <button className="btn-dark"><Upload size={16} /> Import CSV</button>
          </div>
        </div>

        <div style={{display: 'flex', gap: '12px', marginBottom: '24px'}}>
            <select style={{background: '#0a0a0a', border: '1px solid #27272a', color: '#a1a1aa', padding: '8px 16px', borderRadius: '8px', outline: 'none'}}>
                <option>All Status</option>
            </select>
            <div className="admin-search"><Search size={16} /> <input type="text" placeholder="Search candidates..." /></div>
        </div>

        <table className="admin-table">
          <thead>
            <tr><th>Name</th><th>Contact</th><th>Profile</th><th>Applications</th><th>Last Active</th><th>Status</th><th style={{textAlign: 'right'}}>Actions</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <div className="td-flex">
                  <div className="avatar-circle">HM</div>
                  <div className="td-company">Hoang Minh Tuan</div>
                </div>
              </td>
              <td><div className="td-company">tuan.hoang@email.com</div><div className="td-sub">0901111222</div></td>
              <td>
                <div className="progress-container">
                  <div className="progress-track"><div className="progress-fill" style={{width: '95%', backgroundColor: '#10b981'}}></div></div>
                  <span className="progress-text">95%</span>
                </div>
              </td>
              <td>8</td><td>16/3/2024</td><td><span className="admin-badge approved">Active</span></td>
              <td>
                <div className="admin-actions">
                  <button className="admin-btn-icon view"><Eye size={18} /></button>
                  <button className="admin-btn-icon view"><MoreHorizontal size={18} /></button>
                </div>
              </td>
            </tr>
            <tr>
              <td>
                <div className="td-flex">
                  <div className="avatar-circle">NT</div>
                  <div className="td-company">Nguyen Thi Lan</div>
                </div>
              </td>
              <td><div className="td-company">lan.nguyen@email.com</div><div className="td-sub">0902222333</div></td>
              <td>
                <div className="progress-container">
                  <div className="progress-track"><div className="progress-fill" style={{width: '80%', backgroundColor: '#10b981'}}></div></div>
                  <span className="progress-text">80%</span>
                </div>
              </td>
              <td>5</td><td>15/3/2024</td><td><span className="admin-badge approved">Active</span></td>
              <td>
                <div className="admin-actions"><button className="admin-btn-icon view"><Eye size={18} /></button><button className="admin-btn-icon view"><MoreHorizontal size={18} /></button></div>
              </td>
            </tr>
            <tr>
              <td>
                <div className="td-flex">
                  <div className="avatar-circle" style={{color: '#a1a1aa', background: 'rgba(113,113,122,0.1)'}}>TV</div>
                  <div className="td-company">Tran Van Hung</div>
                </div>
              </td>
              <td><div className="td-company">hung.tran@email.com</div><div className="td-sub">0903333444</div></td>
              <td>
                <div className="progress-container">
                  <div className="progress-track"><div className="progress-fill" style={{width: '45%', backgroundColor: '#10b981'}}></div></div>
                  <span className="progress-text">45%</span>
                </div>
              </td>
              <td>2</td><td>20/2/2024</td><td><span className="admin-badge inactive">Inactive</span></td>
              <td>
                <div className="admin-actions"><button className="admin-btn-icon view"><Eye size={18} /></button><button className="admin-btn-icon view"><MoreHorizontal size={18} /></button></div>
              </td>
            </tr>
            <tr>
              <td>
                <div className="td-flex">
                  <div className="avatar-circle" style={{color: '#ef4444', background: 'rgba(239,68,68,0.1)'}}>PQ</div>
                  <div className="td-company">Pham Quoc Bao</div>
                </div>
              </td>
              <td><div className="td-company">bao.pham@email.com</div><div className="td-sub">0905555666</div></td>
              <td>
                <div className="progress-container">
                  <div className="progress-track"><div className="progress-fill" style={{width: '60%', backgroundColor: '#10b981'}}></div></div>
                  <span className="progress-text">60%</span>
                </div>
              </td>
              <td>0</td><td>1/2/2024</td><td><span className="admin-badge suspended">Suspended</span></td>
              <td>
                <div className="admin-actions"><button className="admin-btn-icon view"><Eye size={18} /></button><button className="admin-btn-icon view"><MoreHorizontal size={18} /></button></div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );

  // ===================== GIAO DIỆN 4: APPLICATIONS =====================
  const renderApplications = () => (
    <>
      <header className="admin-header">
        <h1 className="admin-title">Application Management</h1>
        <p className="admin-subtitle">Review all job applications, track status, and manage the hiring pipeline</p>
      </header>

      {/* Thẻ thống kê nhanh */}
      <div className="admin-stats-row" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        <div className="admin-stat-box" style={{flexDirection: 'column', alignItems: 'flex-start', gap: 8}}><p>Total</p><h3>8</h3></div>
        <div className="admin-stat-box" style={{flexDirection: 'column', alignItems: 'flex-start', gap: 8}}><p>Pending</p><h3>2</h3></div>
        <div className="admin-stat-box" style={{flexDirection: 'column', alignItems: 'flex-start', gap: 8}}><p>Reviewing</p><h3 style={{color: '#38bdf8'}}>1</h3></div>
        <div className="admin-stat-box" style={{flexDirection: 'column', alignItems: 'flex-start', gap: 8}}><p>Shortlisted</p><h3 style={{color: '#10b981'}}>1</h3></div>
        <div className="admin-stat-box" style={{flexDirection: 'column', alignItems: 'flex-start', gap: 8}}><p>Interview</p><h3 style={{color: '#fbbf24'}}>1</h3></div>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <div className="admin-card-title"><FileText size={20} color="#10b981" /> Application Management</div>
          <div style={{display: 'flex', gap: '12px'}}>
             <select style={{background: '#0a0a0a', border: '1px solid #27272a', color: '#a1a1aa', padding: '8px 16px', borderRadius: '8px', outline: 'none'}}><option>All Status</option></select>
             <div className="admin-search"><Search size={16} /> <input type="text" placeholder="Search applications..." /></div>
          </div>
        </div>

        <table className="admin-table">
          <thead>
            <tr><th>Candidate</th><th>Job Position</th><th>Applied Date</th><th>Match Score</th><th>Status</th><th style={{textAlign: 'right'}}>Actions</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <div className="td-flex">
                  <div className="avatar-circle">HM</div>
                  <div className="td-company">Hoang Minh Tuan<br/><span className="td-sub">tuan.hoang@email.com</span></div>
                </div>
              </td>
              <td><div className="td-company">Senior Software Engineer</div><div className="td-sub">TechViet Solutions</div></td>
              <td>16/3/2024</td>
              <td>
                <div className="progress-container">
                  <div className="progress-track"><div className="progress-fill" style={{width: '92%', backgroundColor: '#10b981'}}></div></div>
                  <span className="progress-text">92%</span>
                </div>
              </td>
              <td><span className="admin-badge reviewing"><Eye size={12} style={{display:'inline', marginRight:4}}/> Reviewing</span></td>
              <td><div className="admin-actions"><button className="admin-btn-icon view"><Eye size={18} /></button><button className="admin-btn-icon view"><MoreHorizontal size={18} /></button></div></td>
            </tr>
            <tr>
              <td>
                <div className="td-flex">
                  <div className="avatar-circle">HM</div>
                  <div className="td-company">Hoang Minh Tuan<br/><span className="td-sub">tuan.hoang@email.com</span></div>
                </div>
              </td>
              <td><div className="td-company">Product Designer</div><div className="td-sub">TechViet Solutions</div></td>
              <td>15/3/2024</td>
              <td>
                <div className="progress-container">
                  <div className="progress-track"><div className="progress-fill" style={{width: '65%', backgroundColor: '#fbbf24'}}></div></div>
                  <span className="progress-text">65%</span>
                </div>
              </td>
              <td><span className="admin-badge pending"><Clock size={12} style={{display:'inline', marginRight:4}}/> Pending</span></td>
              <td><div className="admin-actions"><button className="admin-btn-icon view"><Eye size={18} /></button><button className="admin-btn-icon view"><MoreHorizontal size={18} /></button></div></td>
            </tr>
            <tr>
              <td>
                <div className="td-flex">
                  <div className="avatar-circle">NT</div>
                  <div className="td-company">Nguyen Thi Lan<br/><span className="td-sub">lan.nguyen@email.com</span></div>
                </div>
              </td>
              <td><div className="td-company">Marketing Manager</div><div className="td-sub">Global Finance Corp</div></td>
              <td>15/3/2024</td>
              <td>
                <div className="progress-container">
                  <div className="progress-track"><div className="progress-fill" style={{width: '88%', backgroundColor: '#10b981'}}></div></div>
                  <span className="progress-text">88%</span>
                </div>
              </td>
              <td><span className="admin-badge shortlisted">☆ Shortlisted</span></td>
              <td><div className="admin-actions"><button className="admin-btn-icon view"><Eye size={18} /></button><button className="admin-btn-icon view"><MoreHorizontal size={18} /></button></div></td>
            </tr>
             <tr>
              <td>
                <div className="td-flex">
                  <div className="avatar-circle">LT</div>
                  <div className="td-company">Le Thi Mai<br/><span className="td-sub">mai.le@email.com</span></div>
                </div>
              </td>
              <td><div className="td-company">Product Designer</div><div className="td-sub">TechViet Solutions</div></td>
              <td>14/3/2024</td>
              <td>
                <div className="progress-container">
                  <div className="progress-track"><div className="progress-fill" style={{width: '96%', backgroundColor: '#10b981'}}></div></div>
                  <span className="progress-text">96%</span>
                </div>
              </td>
              <td><span className="admin-badge interview">📅 Interview</span></td>
              <td><div className="admin-actions"><button className="admin-btn-icon view"><Eye size={18} /></button><button className="admin-btn-icon view"><MoreHorizontal size={18} /></button></div></td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );

  // ===================== RENDER CHÍNH (BỌC LAYOUT) =====================
  return (
    <div className="admin-container">
      {/* SIDEBAR TĨNH BÊN TRÁI */}
      <aside className="admin-sidebar">
              <div className="admin-logo">
                  <img src={logoCareCV} alt="CareCV Logo" className="logo-img" style={{ height: 100 }} />
                  Admin Panel
              </div>

        <nav className="admin-nav">
          {/* Gắn sự kiện onClick để đổi state activeTab */}
          <div className={`admin-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
            <LayoutDashboard size={20} /> Dashboard
          </div>
          <div className={`admin-nav-item ${activeTab === 'recruiter' ? 'active' : ''}`} onClick={() => setActiveTab('recruiter')}>
            <ShieldCheck size={20} /> Recruiter Approval
          </div>
          <div className={`admin-nav-item ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
            <Users size={20} /> User Management
          </div>
          <div className={`admin-nav-item ${activeTab === 'applications' ? 'active' : ''}`} onClick={() => setActiveTab('applications')}>
            <FileText size={20} /> Applications
          </div>
          <div className="admin-nav-item">
            <Settings size={20} /> Settings
          </div>
        </nav>

        <div className="admin-user-profile">
          <div className="admin-avatar">AD</div>
          <div className="admin-user-info">
            <span className="admin-name">Admin User</span>
            <span className="admin-email">admin@system.com</span>
          </div>
        </div>
        <Link to="/dang-nhap" className="admin-logout" style={{ textDecoration: 'none' }}>
          <LogOut size={18} /> Sign Out
        </Link>
      </aside>

      {/* KHU VỰC NỘI DUNG ĐỘNG BÊN PHẢI */}
      <main className="admin-main">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'recruiter' && renderRecruiterApproval()}
        {activeTab === 'users' && renderUserManagement()}
        {activeTab === 'applications' && renderApplications()}
      </main>
    </div>
  );
};

export default AdminDashboard;