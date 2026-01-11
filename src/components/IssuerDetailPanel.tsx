import { CheckCircle, Send, Edit, XCircle, Upload, FileText, Clock, X } from 'lucide-react';

interface IssuerDetailPanelProps {
  issuer: {
    id: number;
    name: string;
    email: string;
    organization: string;
    verified: boolean;
    signatureMethod: string;
    lastActivity: string;
    role: string;
    templates: number;
    documentsIssued: number;
  };
  onClose: () => void;
  isMobile?: boolean;
}

export function IssuerDetailPanel({ issuer, onClose, isMobile = false }: IssuerDetailPanelProps) {
  const auditEvents = [
    { id: 1, event: 'Signed certificate', document: 'Leadership Excellence', timestamp: '2026-01-11 14:23' },
    { id: 2, event: 'Uploaded signature', document: '-', timestamp: '2026-01-10 09:15' },
    { id: 3, event: 'Signed certificate', document: 'Advanced Analytics', timestamp: '2026-01-09 16:45' },
    { id: 4, event: 'Request received', document: 'Project Management', timestamp: '2026-01-08 11:30' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 h-full overflow-y-auto">
      {/* Header */}
      <div className="p-4 md:p-6 border-b border-gray-200 bg-gradient-to-br from-green-50 to-yellow-50 sticky top-0 z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-green-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-semibold text-base md:text-lg">
              {issuer.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base md:text-lg font-serif font-semibold text-gray-900">{issuer.name}</h3>
                {issuer.verified && (
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                )}
              </div>
              <p className="text-xs md:text-sm text-gray-600">{issuer.role}</p>
            </div>
          </div>
          {isMobile && (
            <button onClick={onClose} className="p-2 hover:bg-white rounded-lg transition-colors">
              <X className="w-5 h-5 text-gray-600" />
            </button>
          )}
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2">
          <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-xs md:text-sm">
            <Send className="w-3 h-3 md:w-4 md:h-4" />
            Send Request
          </button>
          <button className="flex items-center justify-center gap-2 px-3 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-xs md:text-sm">
            <Edit className="w-3 h-3 md:w-4 md:h-4" />
            Edit
          </button>
          <button className="flex items-center justify-center gap-2 px-3 py-2 bg-white text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors text-xs md:text-sm">
            <XCircle className="w-3 h-3 md:w-4 md:h-4" />
          </button>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-4 md:p-6 border-b border-gray-200">
        <h4 className="text-xs md:text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Contact Details</h4>
        <div className="space-y-3 text-xs md:text-sm">
          <div>
            <span className="text-gray-600">Email:</span>
            <p className="font-medium text-gray-900 break-all">{issuer.email}</p>
          </div>
          <div>
            <span className="text-gray-600">Organization:</span>
            <p className="font-medium text-gray-900">{issuer.organization}</p>
          </div>
          <div>
            <span className="text-gray-600">Last Activity:</span>
            <p className="font-medium text-gray-900">{issuer.lastActivity}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-3">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-600">Templates</p>
              <p className="text-xl md:text-2xl font-semibold text-gray-900">{issuer.templates}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-600">Issued</p>
              <p className="text-xl md:text-2xl font-semibold text-gray-900">{issuer.documentsIssued}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Status Section */}
      <div className="p-4 md:p-6 border-b border-gray-200">
        <h4 className="text-xs md:text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Signature Status</h4>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm text-gray-600">Default Method</span>
            <span className="text-xs md:text-sm font-medium text-gray-900">{issuer.signatureMethod}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm text-gray-600">Allow Drawing</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
            </label>
          </div>

          {/* Signature Sample Preview */}
          <div className="mt-4">
            <p className="text-xs md:text-sm text-gray-600 mb-2">Signature Sample:</p>
            <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center">
              <p className="font-script text-2xl md:text-3xl text-gray-900 mb-2">{issuer.name}</p>
              <button className="flex items-center gap-2 text-xs md:text-sm text-green-600 hover:text-green-700">
                <Upload className="w-3 h-3 md:w-4 md:h-4" />
                Upload New Signature
              </button>
            </div>
          </div>

          <div className="pt-3 space-y-2">
            <label className="flex items-center gap-2 text-xs md:text-sm text-gray-700">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
              Allow drawn signature
            </label>
            <label className="flex items-center gap-2 text-xs md:text-sm text-gray-700">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
              Allow uploaded image
            </label>
            <label className="flex items-center gap-2 text-xs md:text-sm text-gray-700">
              <input type="checkbox" className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
              Allow typed signature
            </label>
            <label className="flex items-center gap-2 text-xs md:text-sm text-gray-700">
              <input type="checkbox" className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
              Require digital certificate (PKI)
            </label>
          </div>
        </div>
      </div>

      {/* Audit & Logs */}
      <div className="p-4 md:p-6">
        <h4 className="text-xs md:text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Audit Log</h4>
        <div className="space-y-3">
          {auditEvents.map((event) => (
            <div key={event.id} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0">
              <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
              <div className="flex-1 min-w-0">
                <p className="text-xs md:text-sm font-medium text-gray-900">{event.event}</p>
                {event.document !== '-' && (
                  <p className="text-xs text-gray-600 flex items-center gap-1 mt-1">
                    <FileText className="w-3 h-3" />
                    {event.document}
                  </p>
                )}
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3" />
                  {event.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}