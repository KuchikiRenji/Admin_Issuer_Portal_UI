import { useState } from 'react';
import { Search, Filter, Plus, Mail, Building, CheckCircle, XCircle, Edit, Trash2, Send } from 'lucide-react';
import { IssuerDetailPanel } from './IssuerDetailPanel';

export function IssuerList() {
  const [selectedIssuer, setSelectedIssuer] = useState<number | null>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDetailPanel, setShowDetailPanel] = useState(false);

  const issuers = [
    { 
      id: 1, 
      name: 'Dr. Sarah Mitchell', 
      email: 'sarah.mitchell@university.edu', 
      organization: 'University of Excellence', 
      verified: true, 
      signatureMethod: 'Embedded', 
      lastActivity: '2026-01-11',
      role: 'Dean of Studies',
      templates: 3,
      documentsIssued: 47
    },
    { 
      id: 2, 
      name: 'Prof. Michael Chen', 
      email: 'mchen@academy.org', 
      organization: 'Tech Academy', 
      verified: true, 
      signatureMethod: 'Request', 
      lastActivity: '2026-01-10',
      role: 'Program Director',
      templates: 2,
      documentsIssued: 32
    },
    { 
      id: 3, 
      name: 'Dr. James Wilson', 
      email: 'jwilson@institute.com', 
      organization: 'Professional Institute', 
      verified: false, 
      signatureMethod: 'Request', 
      lastActivity: '2026-01-08',
      role: 'Chief Instructor',
      templates: 1,
      documentsIssued: 15
    },
    { 
      id: 4, 
      name: 'Prof. Lisa Anderson', 
      email: 'landerson@college.edu', 
      organization: 'Design College', 
      verified: true, 
      signatureMethod: 'Embedded', 
      lastActivity: '2026-01-09',
      role: 'Department Head',
      templates: 4,
      documentsIssued: 58
    },
    { 
      id: 5, 
      name: 'Dr. Robert Taylor', 
      email: 'rtaylor@business.org', 
      organization: 'Business School', 
      verified: true, 
      signatureMethod: 'Embedded', 
      lastActivity: '2026-01-07',
      role: 'Executive Director',
      templates: 2,
      documentsIssued: 41
    },
  ];

  const selectedIssuerData = issuers.find(i => i.id === selectedIssuer);

  const handleIssuerClick = (id: number) => {
    setSelectedIssuer(id);
    setShowDetailPanel(true);
  };

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-4 md:mb-6">
        <h2 className="text-2xl md:text-3xl font-serif font-semibold text-gray-900 mb-1 md:mb-2">Issuers</h2>
        <p className="text-sm md:text-base text-gray-600">Manage certificate issuers and signature configurations</p>
      </div>

      {/* Search & Actions */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4 md:mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search issuers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 md:pl-10 pr-4 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm md:text-base">
          <Filter className="w-4 h-4" />
          <span>Filters</span>
        </button>
        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm md:text-base">
          <Plus className="w-4 h-4" />
          <span>Add Issuer</span>
        </button>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Issuer
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Organization
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Verified
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Method
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Activity
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {issuers.map((issuer) => (
                <tr 
                  key={issuer.id} 
                  onClick={() => handleIssuerClick(issuer.id)}
                  className={`cursor-pointer transition-colors ${
                    selectedIssuer === issuer.id ? 'bg-green-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-semibold">
                        {issuer.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{issuer.name}</p>
                        <p className="text-sm text-gray-600 flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {issuer.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Building className="w-4 h-4" />
                      {issuer.organization}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {issuer.verified ? (
                      <div className="flex items-center gap-1 text-green-700">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Yes</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-gray-500">
                        <XCircle className="w-4 h-4" />
                        <span className="text-sm">No</span>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-900">{issuer.signatureMethod}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{issuer.lastActivity}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={(e) => { e.stopPropagation(); }}
                        className="p-2 hover:bg-gray-100 rounded transition-colors" 
                        title="Edit"
                      >
                        <Edit className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); }}
                        className="p-2 hover:bg-gray-100 rounded transition-colors" 
                        title="Send Request"
                      >
                        <Send className="w-4 h-4 text-green-600" />
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); }}
                        className="p-2 hover:bg-gray-100 rounded transition-colors" 
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden space-y-3">
        {issuers.map((issuer) => (
          <div
            key={issuer.id}
            onClick={() => handleIssuerClick(issuer.id)}
            className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-pointer transition-colors ${
              selectedIssuer === issuer.id ? 'border-green-600 bg-green-50' : ''
            }`}
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-semibold">
                {issuer.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-gray-900">{issuer.name}</h4>
                  {issuer.verified && <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />}
                </div>
                <p className="text-xs text-gray-600 flex items-center gap-1 mb-1 truncate">
                  <Mail className="w-3 h-3 flex-shrink-0" />
                  {issuer.email}
                </p>
                <p className="text-xs text-gray-600 flex items-center gap-1 truncate">
                  <Building className="w-3 h-3 flex-shrink-0" />
                  {issuer.organization}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Method: {issuer.signatureMethod}</span>
              <span className="text-gray-500">{issuer.lastActivity}</span>
            </div>
            <div className="flex gap-2 mt-3 pt-3 border-t border-gray-200">
              <button 
                onClick={(e) => { e.stopPropagation(); }}
                className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-xs border border-gray-300 rounded hover:bg-gray-50" 
              >
                <Edit className="w-3 h-3" />
                Edit
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); }}
                className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-xs bg-green-600 text-white rounded hover:bg-green-700" 
              >
                <Send className="w-3 h-3" />
                Request
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Detail Panel as Modal */}
      {selectedIssuerData && showDetailPanel && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg max-h-[90vh] overflow-y-auto">
            <IssuerDetailPanel 
              issuer={selectedIssuerData} 
              onClose={() => setShowDetailPanel(false)} 
              isMobile={true}
            />
          </div>
        </div>
      )}

      {/* Desktop Detail Panel */}
      {selectedIssuerData && (
        <div className="hidden lg:block fixed right-8 top-32 bottom-8 w-96 z-10">
          <IssuerDetailPanel issuer={selectedIssuerData} onClose={() => setSelectedIssuer(null)} />
        </div>
      )}
    </div>
  );
}