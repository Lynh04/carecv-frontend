import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/Admin/AdminSidebar';
import AdminStats from '../../components/Admin/AdminStats';
import AdminUserManagement from '../../components/Admin/AdminUserManagement';
import AdminRecruiterApproval from '../../components/Admin/AdminRecruiterApproval';
import AdminApplications from '../../components/Admin/AdminApplications';
import AdminModal from '../../components/Admin/AdminModal';
import Alert from '../../components/Admin/Alert';
import ConfirmDialog from '../../components/Admin/ConfirmDialog';
import api from '../../api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({
    total_users: 0,
    total_candidates: 0,
    total_recruiters: 0,
    total_admins: 0,
    total_jobs: 0,
    total_applications: 0,
    total_pending_recruiters: 0,
    total_unverified_users: 0
  });
  const [users, setUsers] = useState([]);
  const [recruiters, setRecruiters] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  // Separate search term for applications
  const [applicationSearchTerm, setApplicationSearchTerm] = useState('');

  // Alert state
  const [alert, setAlert] = useState(null);

  // Confirm Dialog state
  const [confirmDialog, setConfirmDialog] = useState({ isOpen: false });
  const [pendingDeleteUser, setPendingDeleteUser] = useState(null);

  // Pagination states
  const [userPage, setUserPage] = useState(1);
  const [recruiterPage, setRecruiterPage] = useState(1);
  const [applicationPage, setApplicationPage] = useState(1);
  const [userTotal, setUserTotal] = useState(0);
  const [recruiterTotal, setRecruiterTotal] = useState(0);
  const [applicationTotal, setApplicationTotal] = useState(0);

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    full_name: '',
    role: 'candidate'
  });

  // Show alert helper
  const showAlert = (type, message, duration = 4000) => {
    setAlert({ type, message, duration });
  };

  useEffect(() => {
    fetchStats();
    if (activeTab === 'users') {
      setUserPage(1);
      fetchUsers(1);
    }
    if (activeTab === 'recruiter') {
      setRecruiterPage(1);
      fetchRecruiters(1);
    }
    if (activeTab === 'applications') {
      setApplicationPage(1);
      fetchApplications(1);
    }
  }, [activeTab]);

  const fetchStats = async () => {
    try {
      const res = await api.get('/api/admin/stats');
      if (res.data.status) setStats(res.data.data);
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  const fetchUsers = async (page = 1) => {
    setLoading(true);
    try {
      const res = await api.get('/api/admin/users', {
        params: { page, page_size: 10, search: searchTerm }
      });
      if (res.data.status) {
        setUsers(res.data.data.items);
        setUserTotal(res.data.data.total);
        setUserPage(page);
      }
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecruiters = async (page = 1) => {
    setLoading(true);
    try {
      const res = await api.get('/api/admin/recruiters', {
        params: { page, page_size: 10 }
      });
      if (res.data.status) {
        setRecruiters(res.data.data.items);
        setRecruiterTotal(res.data.data.total);
        setRecruiterPage(page);
      }
    } catch (err) {
      console.error("Error fetching recruiters:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchApplications = async (page = 1) => {
    setLoading(true);
    try {
      const res = await api.get('/api/admin/applications', {
        params: { page, page_size: 10, search: applicationSearchTerm }
      });
      if (res.data.status) {
        setApplications(res.data.data.items);
        setApplicationTotal(res.data.data.total);
        setApplicationPage(page);
      }
    } catch (err) {
      console.error("Error fetching applications:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateRecruiterStatus = async (id, status) => {
    try {
      await api.put(`/api/admin/recruiters/${id}/status`, null, {
        params: { status }
      });
      fetchRecruiters(recruiterPage);
      fetchStats();
    } catch (err) {
      showAlert('error', 'Lỗi cập nhật trạng thái');
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/admin/users', formData);
      setIsAddModalOpen(false);
      setFormData({ email: '', password: '', full_name: '', role: 'candidate' });
      fetchUsers(userPage);
      fetchStats();
      showAlert('success', 'Tạo người dùng thành công');
    } catch (err) {
      showAlert('error', err.response?.data?.msg || 'Lỗi tạo người dùng');
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/api/admin/users/${selectedUser.id}`, {
        email: formData.email,
        role: formData.role,
        is_active: selectedUser.is_active,
        is_verified: selectedUser.is_verified
      });
      setIsEditModalOpen(false);
      fetchUsers(userPage);
      showAlert('success', 'Cập nhật người dùng thành công');
    } catch (err) {
      showAlert('error', 'Lỗi cập nhật người dùng');
    }
  };

  const handleDeleteUser = async (userId) => {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    // Set pending user and show confirmation dialog
    setPendingDeleteUser(user);
    
    const message = `Email: ${user.email}\nVai trò: ${user.role}\n\n⚡ Xóa sẽ kéo theo:\n` +
      `• Hồ sơ ${user.role === 'recruiter' ? 'nhà tuyển dụng' : 'ứng viên'}\n` +
      `• Tất cả CV, bài đăng công việc\n` +
      `• Tất cả đơn ứng tuyển liên quan`;
    
    setConfirmDialog({
      isOpen: true,
      title: 'Xóa người dùng',
      message,
      isDangerous: true
    });
  };

  const confirmDeleteUser = async () => {
    if (!pendingDeleteUser) return;
    
    const userId = pendingDeleteUser.id;
    setConfirmDialog({ isOpen: false });
    
    try {
      const response = await api.delete(`/api/admin/users/${userId}`);
      if (response.data.status) {
        const cascade = response.data.data;
        let deletionSummary = `Xóa thành công!\n\nChi tiết xóa theo cascade:\n`;
        
        if (cascade.candidate_profile) {
          deletionSummary += `• Hồ sơ ứng viên: ${cascade.candidate_profile}\n`;
        }
        if (cascade.recruiter_profile) {
          deletionSummary += `• Hồ sơ tuyển dụng: ${cascade.recruiter_profile}\n`;
        }
        if (cascade.generated_cvs > 0) {
          deletionSummary += `• CV đã tạo: ${cascade.generated_cvs} file\n`;
        }
        if (cascade.job_postings > 0) {
          deletionSummary += `• Công việc đăng tuyển: ${cascade.job_postings} bài\n`;
        }
        if (cascade.job_applications_as_candidate > 0) {
          deletionSummary += `• Đơn ứng tuyển: ${cascade.job_applications_as_candidate} đơn\n`;
        }
        if (cascade.affected_applications_via_jobs > 0) {
          deletionSummary += `• Đơn ứng tuyển của công việc: ${cascade.affected_applications_via_jobs} đơn\n`;
        }
        
        showAlert('success', deletionSummary);
        fetchUsers(userPage);
        fetchStats();
      } else {
        showAlert('error', 'Lỗi: ' + response.data.msg);
      }
    } catch (err) {
      showAlert('error', 'Lỗi xóa người dùng: ' + (err.response?.data?.msg || err.message));
    } finally {
      setPendingDeleteUser(null);
    }
  };

  const handleToggleUserStatus = async (userId, field, value) => {
    try {
      const updateData = { [field]: value };
      await api.put(`/api/admin/users/${userId}`, updateData);
      fetchUsers(userPage);
    } catch (err) {
      showAlert('error', `Lỗi cập nhật ${field}`);
    }
  };

  const handleAddUser = () => {
    setFormData({ email: '', password: '', full_name: '', role: 'candidate' });
    setIsAddModalOpen(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setFormData({
      email: user.email,
      password: '',
      full_name: user.full_name,
      role: user.role
    });
    setIsEditModalOpen(true);
  };

  const renderDashboard = () => (
    <div className="space-y-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600 text-lg">Welcome back! Here's an overview of your recruitment platform</p>
      </div>
      <AdminStats stats={stats} />
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'recruiter':
        return (
          <AdminRecruiterApproval
            recruiters={recruiters}
            loading={loading}
            onUpdateStatus={handleUpdateRecruiterStatus}
            currentPage={recruiterPage}
            totalItems={recruiterTotal}
            pageSize={10}
            onPageChange={(page) => {
              setRecruiterPage(page);
              fetchRecruiters(page);
            }}
          />
        );
      case 'users':
        return (
          <AdminUserManagement
            users={users}
            loading={loading}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            onSearch={(term) => {
              setSearchTerm(term);
              setUserPage(1);
              fetchUsers(1);
            }}
            onAddUser={handleAddUser}
            onEditUser={handleEditUser}
            onDeleteUser={handleDeleteUser}
            onToggleUserStatus={handleToggleUserStatus}
            currentPage={userPage}
            totalItems={userTotal}
            pageSize={10}
            onPageChange={(page) => {
              setUserPage(page);
              fetchUsers(page);
            }}
          />
        );
      case 'applications':
        return (
          <AdminApplications
            applications={applications}
            loading={loading}
            onStatusChange={() => fetchApplications(applicationPage)}
            currentPage={applicationPage}
            totalItems={applicationTotal}
            pageSize={10}
            onPageChange={(page) => {
              setApplicationPage(page);
              fetchApplications(page);
            }}
            searchTerm={applicationSearchTerm}
            setSearchTerm={setApplicationSearchTerm}
            onSearch={(page = 1) => {
              setApplicationPage(page);
              fetchApplications(page);
            }}
          />
        );
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      {/* Sidebar */}
      <div className="flex-shrink-0">
        <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-gray-50">
        <div className="p-8">
          {renderContent()}
        </div>
      </main>

      {/* Add User Modal */}
      <AdminModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New User"
        onSubmit={handleCreateUser}
        submitText="Create Account"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={formData.full_name}
              onChange={e => setFormData({...formData, full_name: e.target.value})}
              placeholder="Ex: John Doe"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              placeholder="user@example.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Initial Password
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
              placeholder="Minimum 6 characters"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <select
              value={formData.role}
              onChange={e => setFormData({...formData, role: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="candidate">Candidate</option>
              <option value="recruiter">Recruiter (Pre-approved)</option>
              <option value="admin">Administrator</option>
            </select>
          </div>
        </div>
      </AdminModal>

      {/* Edit User Modal */}
      <AdminModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit User Details"
        onSubmit={handleUpdateUser}
        submitText="Save Changes"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <select
              value={formData.role}
              onChange={e => setFormData({...formData, role: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="candidate">Candidate</option>
              <option value="recruiter">Recruiter</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>
      </AdminModal>

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        isDangerous={confirmDialog.isDangerous}
        onConfirm={confirmDeleteUser}
        onCancel={() => {
          setConfirmDialog({ isOpen: false });
          setPendingDeleteUser(null);
        }}
        confirmText="Xóa"
        cancelText="Hủy"
      />

      {/* Alert */}
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          duration={alert.duration}
          onClose={() => setAlert(null)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;