import React from 'react';
import {
  Building2, Clock, Users, Shield, AlertTriangle, FileText
} from 'lucide-react';

const AdminStats = ({ stats }) => {
  const statItems = [
    {
      icon: Building2,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      value: stats.total_recruiters,
      label: 'Total Recruiters'
    },
    {
      icon: Clock,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
      value: stats.total_pending_recruiters,
      label: 'Pending Approvals'
    },
    {
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      value: stats.total_candidates,
      label: 'Total Candidates'
    },
    {
      icon: Shield,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      value: stats.total_admins,
      label: 'Total Admins'
    },
    {
      icon: AlertTriangle,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      value: stats.total_unverified_users,
      label: 'Unverified Users'
    },
    {
      icon: FileText,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      value: stats.total_applications,
      label: 'Total Applications'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
      {statItems.map((item, index) => (
        <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 hover:border-gray-300">
          <div className="flex items-start justify-between">
            <div>
              <div className={`w-12 h-12 ${item.bgColor} rounded-lg flex items-center justify-center mb-4 transition-transform duration-300`}>
                <item.icon className={`${item.color}`} size={24} />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{item.value}</div>
              <div className="text-xs font-medium text-gray-600">{item.label}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminStats;