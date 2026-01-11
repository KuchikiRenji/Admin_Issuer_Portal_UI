import { FileText, PenTool, CheckCircle, Download, Users, Eye, Clock, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Dashboard() {
  const metrics = [
    { label: 'Total Issuers', value: '47', icon: Users, color: 'from-green-500 to-green-600' },
    { label: 'Certificates Issued (30d)', value: '342', icon: FileText, color: 'from-blue-500 to-blue-600' },
    { label: 'Pending Signatures', value: '18', icon: Clock, color: 'from-yellow-500 to-yellow-600' },
    { label: 'PDFs Generated Today', value: '23', icon: Download, color: 'from-purple-500 to-purple-600' },
  ];

  const recentCertificates = [
    { id: 1, recipient: 'John Anderson', issuer: 'Dr. Sarah Mitchell', date: '2026-01-11', status: 'Signed', program: 'Leadership Excellence' },
    { id: 2, recipient: 'Emily Roberts', issuer: 'Prof. Michael Chen', date: '2026-01-10', status: 'Pending', program: 'Advanced Analytics' },
    { id: 3, recipient: 'Michael Thompson', issuer: 'Dr. Sarah Mitchell', date: '2026-01-10', status: 'Signed', program: 'Project Management' },
    { id: 4, recipient: 'Sarah Williams', issuer: 'Dr. James Wilson', date: '2026-01-09', status: 'Signed', program: 'Digital Marketing' },
    { id: 5, recipient: 'David Martinez', issuer: 'Prof. Michael Chen', date: '2026-01-09', status: 'Rejected', program: 'Data Science' },
  ];

  const auditActivity = [
    { id: 1, event: 'Signature placed', actor: 'Dr. Sarah Mitchell', detail: 'Leadership Excellence Certificate', timestamp: '5 min ago', ip: '192.168.1.45' },
    { id: 2, event: 'PDF generated', actor: 'System', detail: 'Advanced Analytics Certificate', timestamp: '12 min ago', ip: 'Auto' },
    { id: 3, event: 'Signer invited', actor: 'Admin User', detail: 'Project Management Certificate', timestamp: '1 hour ago', ip: '192.168.1.23' },
    { id: 4, event: 'Certificate created', actor: 'Admin User', detail: 'Digital Marketing Certificate', timestamp: '2 hours ago', ip: '192.168.1.23' },
    { id: 5, event: 'Issuer verified', actor: 'System', detail: 'Dr. James Wilson', timestamp: '3 hours ago', ip: 'Auto' },
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      'Signed': 'bg-green-100 text-green-700 border-green-200',
      'Pending': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'Rejected': 'bg-red-100 text-red-700 border-red-200',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  return (
    <div className="p-4 md:p-8">
      {/* Page Heading */}
      <div className="mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl font-serif font-semibold text-gray-900">Dashboard</h2>
        <p className="text-sm md:text-base text-gray-600 mt-1 md:mt-2">Overview of certificate issuance and signature activity</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.label} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
              <div className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br ${metric.color} rounded-lg flex items-center justify-center mb-3 md:mb-4`}>
                <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <h3 className="text-xl md:text-3xl font-semibold text-gray-900 mb-1">{metric.value}</h3>
              <p className="text-xs md:text-sm text-gray-600">{metric.label}</p>
            </div>
          );
        })}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Left Column (2/3) */}
        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          {/* Quick Actions Panel */}
          <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg border border-green-200 p-4 md:p-6">
            <h3 className="text-base md:text-lg font-serif font-semibold text-gray-900 mb-3 md:mb-4">Quick Actions</h3>
            <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm text-sm md:text-base">
                <FileText className="w-4 h-4 md:w-5 md:h-5" />
                <span className="font-medium">New Certificate</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm md:text-base">
                <Download className="w-4 h-4 md:w-5 md:h-5" />
                <span className="font-medium hidden sm:inline">Upload Template</span>
                <span className="font-medium sm:hidden">Upload</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm md:text-base">
                <Users className="w-4 h-4 md:w-5 md:h-5" />
                <span className="font-medium hidden sm:inline">Invite Issuer</span>
                <span className="font-medium sm:hidden">Invite</span>
              </button>
            </div>
          </div>

          {/* Recent Issued Certificates */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 md:p-6 border-b border-gray-200">
              <h3 className="text-base md:text-lg font-serif font-semibold text-gray-900">Recent Issued Certificates</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {recentCertificates.map((cert) => (
                <div key={cert.id} className="p-4 md:p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col sm:flex-row items-start gap-3 md:gap-4">
                    {/* Certificate Thumbnail */}
                    <div className="flex-shrink-0 w-20 h-14 md:w-24 md:h-16 bg-gradient-to-br from-green-50 to-yellow-50 border-2 border-green-600 rounded flex items-center justify-center">
                      <FileText className="w-6 h-6 md:w-8 md:h-8 text-green-700" />
                    </div>
                    
                    {/* Certificate Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 mb-1 text-sm md:text-base">{cert.program}</h4>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs md:text-sm text-gray-600">
                        <span className="font-script text-sm md:text-base text-gray-800">{cert.recipient}</span>
                        <span className="hidden sm:inline">•</span>
                        <span className="truncate">Issued by {cert.issuer}</span>
                        <span className="hidden sm:inline">•</span>
                        <span>{cert.date}</span>
                      </div>
                    </div>

                    {/* Status & Actions */}
                    <div className="flex items-center gap-2 md:gap-3 self-end sm:self-start">
                      <span className={`px-2 md:px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(cert.status)}`}>
                        {cert.status}
                      </span>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View">
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Download PDF">
                        <Download className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (1/3) */}
        <div className="space-y-4 md:space-y-6">
          {/* Summary Metrics */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
            <h3 className="text-base md:text-lg font-serif font-semibold text-gray-900 mb-4">Performance</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs md:text-sm text-gray-600">Certificates (90d)</span>
                  <span className="text-xs md:text-sm font-semibold text-gray-900">1,247</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs md:text-sm text-gray-600">Certificates (365d)</span>
                  <span className="text-xs md:text-sm font-semibold text-gray-900">4,892</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-sm text-gray-600">Avg. Signing Time</span>
                  <span className="text-xs md:text-sm font-semibold text-green-600 flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    2.3 days
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity / Audit Log */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 md:p-6 border-b border-gray-200">
              <h3 className="text-base md:text-lg font-serif font-semibold text-gray-900">Recent Activity</h3>
            </div>
            <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
              {auditActivity.map((activity) => (
                <div key={activity.id} className="p-3 md:p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start gap-2 md:gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs md:text-sm font-medium text-gray-900">{activity.event}</p>
                      <p className="text-xs text-gray-600 mt-1 truncate">{activity.detail}</p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                        <span className="truncate">{activity.actor}</span>
                        <span>•</span>
                        <span>{activity.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}