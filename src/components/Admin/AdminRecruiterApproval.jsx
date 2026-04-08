import React, { useState } from 'react';
import { Building2, Check, X } from 'lucide-react';
import Pagination from './Pagination';

const AdminRecruiterApproval = ({ 
  recruiters, 
  loading, 
  onUpdateStatus,
  currentPage = 1,
  totalItems = 0,
  pageSize = 10,
  onPageChange
}) => {
  const [confirmDialog, setConfirmDialog] = useState({ isOpen: false });
  const [pendingAction, setPendingAction] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');

  const handleApproveClick = (recruiterId, recruiter) => {
    setPendingAction({ id: recruiterId, action: 'approved', recruiter });
    setConfirmDialog({
      isOpen: true,
      title: 'Phê duyệt nhà tuyển dụng',
      message: `Bạn sắp phê duyệt nhà tuyển dụng:\n\nCông ty: ${recruiter.company_name}\nEmail: ${recruiter.email}\n\nXác nhận phê duyệt?`,
      isDangerous: false
    });
  };

  const handleRejectClick = (recruiterId, recruiter) => {
    setPendingAction({ id: recruiterId, action: 'rejected', recruiter });
    setConfirmDialog({
      isOpen: true,
      title: 'Từ chối nhà tuyển dụng',
      message: `Bạn sắp từ chối nhà tuyển dụng:\n\nCông ty: ${recruiter.company_name}\nEmail: ${recruiter.email}\n\nXác nhận từ chối?`,
      isDangerous: true
    });
  };

  const confirmAction = () => {
    if (pendingAction) {
      onUpdateStatus?.(pendingAction.id, pendingAction.action);
      setConfirmDialog({ isOpen: false });
      setPendingAction(null);
    }
  };
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Recruiter Management</h1>
        <p className="text-gray-600">Verify business information and manage recruiter accounts</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Building2 className="text-green-500" size={24} />
              <h2 className="text-lg font-semibold text-gray-900">All Recruiters</h2>
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-4">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Industry</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center">
                    <div className="text-gray-500">Loading recruiters...</div>
                  </td>
                </tr>
              ) : recruiters.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center">
                    <div className="text-gray-500">No recruiters found.</div>
                  </td>
                </tr>
              ) : (recruiters.filter(r => statusFilter === 'All' || r.status === statusFilter).length === 0) ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center">
                    <div className="text-gray-500">No recruiters with status \"{statusFilter}\".</div>
                  </td>
                </tr>
              ) : recruiters.filter(r => statusFilter === 'All' || r.status === statusFilter).map(r => (
                <tr key={r.user_id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{r.company_name}</div>
                    <div className="text-sm text-gray-500">{r.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{r.email}</div>
                    <div className="text-sm text-gray-500">{r.phone || 'N/A'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{r.industry || 'N/A'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{new Date(r.created_at).toLocaleDateString()}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      r.status === 'approved' ? 'bg-green-100 text-green-800' :
                      r.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      {r.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleApproveClick(r.user_id, r)}
                            className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors"
                            title="Approve"
                          >
                            <Check size={16} />
                          </button>
                          <button
                            onClick={() => handleRejectClick(r.user_id, r)}
                            className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-colors"
                            title="Reject"
                          >
                            <X size={16} />
                          </button>
                        </>
                      )}
                      {r.status !== 'pending' && (
                        <span className="text-xs text-gray-500 px-2 py-1">Processed</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {onPageChange && (
          <Pagination
            currentPage={currentPage}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={onPageChange}
          />
        )}
      </div>

      {/* Confirm Dialog */}
      {confirmDialog.isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 animate-in zoom-in-95 duration-300">
            <div className="border-b border-gray-200 px-6 py-4">
              <h2 className="text-lg font-semibold text-gray-900">{confirmDialog.title}</h2>
            </div>
            <div className="px-6 py-4">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {confirmDialog.message}
              </p>
            </div>
            <div className="border-t border-gray-200 px-6 py-4 flex gap-3 justify-end">
              <button
                onClick={() => {
                  setConfirmDialog({ isOpen: false });
                  setPendingAction(null);
                }}
                className="px-4 py-2 rounded-lg font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
              >
                Hủy
              </button>
              <button
                onClick={confirmAction}
                className={`px-4 py-2 rounded-lg font-medium text-white transition-colors duration-200 shadow-lg ${
                  confirmDialog.isDangerous
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                {confirmDialog.isDangerous ? 'Từ chối' : 'Phê duyệt'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminRecruiterApproval;