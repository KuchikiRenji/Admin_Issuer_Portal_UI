import { useState } from 'react';
import { Plus, Search, Calendar, User, Mail, Clock, CheckCircle, XCircle, Send } from 'lucide-react';

export function SignatureRequests() {
  const [showNewRequestModal, setShowNewRequestModal] = useState(false);

  const requests = [
    {
      id: 1,
      documentName: 'Employment_Contract_2026.pdf',
      requester: 'Admin User',
      signers: [
        { name: 'John Doe', email: 'john@example.com', status: 'signed', signedDate: '2026-01-10' },
        { name: 'Jane Smith', email: 'jane@example.com', status: 'pending', signedDate: null },
      ],
      createdDate: '2026-01-08',
      dueDate: '2026-01-15',
      status: 'In Progress',
    },
    {
      id: 2,
      documentName: 'NDA_Agreement.pdf',
      requester: 'Admin User',
      signers: [
        { name: 'Mike Johnson', email: 'mike@example.com', status: 'signed', signedDate: '2026-01-09' },
      ],
      createdDate: '2026-01-07',
      dueDate: '2026-01-12',
      status: 'Completed',
    },
    {
      id: 3,
      documentName: 'Partnership_Agreement.pdf',
      requester: 'Admin User',
      signers: [
        { name: 'Sarah Wilson', email: 'sarah@example.com', status: 'signed', signedDate: '2026-01-06' },
        { name: 'Tom Brown', email: 'tom@example.com', status: 'pending', signedDate: null },
        { name: 'Lisa Davis', email: 'lisa@example.com', status: 'pending', signedDate: null },
      ],
      createdDate: '2026-01-05',
      dueDate: '2026-01-20',
      status: 'In Progress',
    },
    {
      id: 4,
      documentName: 'Vendor_Contract.pdf',
      requester: 'Admin User',
      signers: [
        { name: 'David Lee', email: 'david@example.com', status: 'declined', signedDate: null },
      ],
      createdDate: '2026-01-04',
      dueDate: '2026-01-10',
      status: 'Declined',
    },
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      'Completed': 'bg-green-100 text-green-700',
      'In Progress': 'bg-blue-100 text-blue-700',
      'Pending': 'bg-yellow-100 text-yellow-700',
      'Declined': 'bg-red-100 text-red-700',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  const getSignerStatusIcon = (status: string) => {
    switch (status) {
      case 'signed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'declined':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-600" />;
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Signature Requests</h2>
            <p className="text-gray-600 mt-1">Manage and track signature requests</p>
          </div>
          <button
            onClick={() => setShowNewRequestModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Request
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search signature requests..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {requests.map((request) => (
          <div key={request.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{request.documentName}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{request.requester}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>Created: {request.createdDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>Due: {request.dueDate}</span>
                    </div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                  {request.status}
                </span>
              </div>

              {/* Signers */}
              <div className="border-t border-gray-200 pt-4">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Signers ({request.signers.length})</h4>
                <div className="space-y-2">
                  {request.signers.map((signer, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {getSignerStatusIcon(signer.status)}
                        <div>
                          <p className="font-medium text-gray-900">{signer.name}</p>
                          <p className="text-sm text-gray-600 flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            {signer.email}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 capitalize">{signer.status}</p>
                        {signer.signedDate && (
                          <p className="text-xs text-gray-500">Signed: {signer.signedDate}</p>
                        )}
                        {signer.status === 'pending' && (
                          <button className="mt-1 text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1">
                            <Send className="w-3 h-3" />
                            Send Reminder
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* New Request Modal */}
      {showNewRequestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900">New Signature Request</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Document</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Select a document...</option>
                  <option>Employment_Contract_2026.pdf</option>
                  <option>NDA_Agreement.pdf</option>
                  <option>Partnership_Agreement.pdf</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Signers</label>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Name"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button className="text-sm text-blue-600 hover:text-blue-700">+ Add another signer</button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message (Optional)</label>
                <textarea
                  rows={4}
                  placeholder="Add a message for the signers..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowNewRequestModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowNewRequestModal(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
