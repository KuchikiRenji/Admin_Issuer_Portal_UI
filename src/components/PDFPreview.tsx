import { useState } from 'react';
import { 
  ZoomIn, 
  ZoomOut, 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  Printer, 
  Eye, 
  EyeOff,
  CheckCircle,
  Clock,
  FileText
} from 'lucide-react';

export function PDFPreview() {
  const [zoom, setZoom] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const [showSignerInfo, setShowSignerInfo] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);

  const totalPages = 1;

  const auditTrail = [
    { 
      id: 1, 
      event: 'Certificate created', 
      timestamp: '2026-01-11 09:00:00 UTC', 
      actor: 'Admin User', 
      ip: '192.168.1.23',
      device: 'Chrome 120 on Windows'
    },
    { 
      id: 2, 
      event: 'Signature field added', 
      timestamp: '2026-01-11 09:05:30 UTC', 
      actor: 'Admin User', 
      ip: '192.168.1.23',
      device: 'Chrome 120 on Windows'
    },
    { 
      id: 3, 
      event: 'Signing request sent', 
      timestamp: '2026-01-11 09:10:15 UTC', 
      actor: 'System', 
      ip: 'Auto',
      device: 'Email Service'
    },
    { 
      id: 4, 
      event: 'Document viewed', 
      timestamp: '2026-01-11 10:15:22 UTC', 
      actor: 'Dr. Sarah Mitchell', 
      ip: '203.45.67.89',
      device: 'Safari 17 on macOS'
    },
    { 
      id: 5, 
      event: 'Signature placed', 
      timestamp: '2026-01-11 10:18:45 UTC', 
      actor: 'Dr. Sarah Mitchell', 
      ip: '203.45.67.89',
      device: 'Safari 17 on macOS',
      method: 'Drawn signature'
    },
  ];

  const signatures = [
    { 
      id: 1, 
      signer: 'Dr. Sarah Mitchell', 
      role: 'Issuer', 
      status: 'Signed', 
      timestamp: '2026-01-11 10:18:45 UTC',
      method: 'Drawn signature',
      ip: '203.45.67.89'
    },
    { 
      id: 2, 
      signer: 'John Anderson', 
      role: 'Recipient', 
      status: 'Pending', 
      timestamp: null,
      method: 'Typed signature',
      ip: null
    },
  ];

  const handleGeneratePDF = () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    
    // Simulate PDF generation progress
    const interval = setInterval(() => {
      setGenerationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsGenerating(false);
            setGenerationProgress(0);
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div className="p-8 h-full">
      {/* Page Header */}
      <div className="mb-6">
        <h2 className="text-3xl font-serif font-semibold text-gray-900 mb-2">PDF Preview & Generation</h2>
        <p className="text-gray-600">Review and finalize your certificate before generating the PDF</p>
      </div>

      <div className="flex gap-6 h-[calc(100vh-200px)]">
        {/* Center: PDF Viewer */}
        <div className="flex-1 flex flex-col bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Topbar */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <h3 className="font-medium text-gray-900">Leadership_Excellence_Certificate.pdf</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="p-2 hover:bg-gray-100 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4 text-gray-600" />
                </button>
                <span className="text-sm text-gray-600">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 hover:bg-gray-100 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoom(Math.max(50, zoom - 10))}
                className="p-2 hover:bg-gray-100 rounded transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4 text-gray-600" />
              </button>
              <span className="text-sm font-medium text-gray-900 min-w-[60px] text-center">{zoom}%</span>
              <button
                onClick={() => setZoom(Math.min(200, zoom + 10))}
                className="p-2 hover:bg-gray-100 rounded transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4 text-gray-600" />
              </button>
              <div className="w-px h-6 bg-gray-300 mx-2"></div>
              <button
                onClick={() => setShowSignerInfo(!showSignerInfo)}
                className={`p-2 rounded transition-colors ${showSignerInfo ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100 text-gray-600'}`}
                title="Toggle Signer Info"
              >
                {showSignerInfo ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
              <button className="p-2 hover:bg-gray-100 rounded transition-colors" title="Print">
                <Printer className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* PDF Viewer */}
          <div className="flex-1 overflow-auto bg-gray-100 p-8">
            <div
              className="mx-auto bg-white shadow-lg relative"
              style={{
                width: `${(8.5 * 96 * zoom) / 100}px`,
                height: `${(11 * 96 * zoom) / 100}px`,
              }}
            >
              {/* Certificate Content */}
              <div className="absolute inset-0 p-12 border-8 border-double border-green-700">
                <div className="h-full border-2 border-yellow-600 p-8 flex flex-col items-center justify-between">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center">
                      <span className="text-white text-2xl">★</span>
                    </div>
                    <h1 className="text-4xl font-serif font-semibold text-gray-900 mb-2">Certificate of Excellence</h1>
                    <p className="text-sm text-gray-600">This is to certify that</p>
                  </div>
                  
                  <div className="text-center my-8">
                    <p className="font-script text-5xl text-gray-900 mb-4">John Anderson</p>
                    <p className="text-gray-700">has successfully completed the</p>
                    <p className="text-xl font-semibold text-gray-900 mt-2">Leadership Excellence Program</p>
                    <p className="text-sm text-gray-600 mt-4">Awarded on January 11, 2026</p>
                  </div>

                  <div className="w-full flex justify-between items-end text-sm">
                    <div className="text-center relative">
                      <div className="mb-2">
                        <p className="font-script text-3xl text-gray-900">Dr. Sarah Mitchell</p>
                        {showSignerInfo && (
                          <p className="text-xs text-green-600 mt-1">Signed: Jan 11, 2026 10:18 UTC</p>
                        )}
                      </div>
                      <div className="border-t border-gray-400 pt-2 w-48">
                        <p className="text-gray-600">Authorized Signature</p>
                      </div>
                    </div>
                    <div className="text-center relative">
                      <div className="mb-2 h-12 flex items-center justify-center">
                        <p className="text-gray-400 italic text-xs">(Pending recipient signature)</p>
                      </div>
                      <div className="border-t border-gray-400 pt-2 w-48">
                        <p className="text-gray-600">Recipient Signature</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="flex items-center justify-between p-4 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>1 of 2 signatures completed</span>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-white transition-colors text-sm">
                Cancel
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                Apply Signatures
              </button>
              <button
                onClick={handleGeneratePDF}
                disabled={isGenerating}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                {isGenerating ? 'Generating...' : 'Generate PDF'}
              </button>
            </div>
          </div>

          {/* Generation Progress */}
          {isGenerating && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
              <div className="bg-white rounded-lg p-8 max-w-md w-full">
                <h3 className="text-lg font-serif font-semibold text-gray-900 mb-4">Generating PDF...</h3>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${generationProgress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 text-center">{generationProgress}%</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="w-96 space-y-6 overflow-y-auto">
          {/* Generation Options */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-serif font-semibold text-gray-900 mb-4">Generation Options</h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Flatten signatures</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Include audit trail</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Embed digital certificate</span>
                <input type="checkbox" className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
              </label>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">File Format</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm">
                  <option>PDF (Standard)</option>
                  <option>PDF/A (Archive)</option>
                  <option>PDF/A-3 (with attachments)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quality</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm">
                  <option>High (Recommended)</option>
                  <option>Medium (Smaller file)</option>
                  <option>Low (Email friendly)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Signature Summary */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-serif font-semibold text-gray-900 mb-4">Signature Summary</h3>
            <div className="space-y-3">
              {signatures.map((sig) => (
                <div key={sig.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{sig.signer}</p>
                      <p className="text-xs text-gray-600">{sig.role}</p>
                    </div>
                    {sig.status === 'Signed' ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <Clock className="w-5 h-5 text-yellow-600" />
                    )}
                  </div>
                  <div className="text-xs text-gray-600 space-y-1">
                    <p>Method: {sig.method}</p>
                    {sig.timestamp && <p>Signed: {sig.timestamp}</p>}
                    {sig.ip && <p>IP: {sig.ip}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Audit Trail */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-serif font-semibold text-gray-900 mb-4">Audit Trail</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {auditTrail.map((entry) => (
                <details key={entry.id} className="group">
                  <summary className="flex items-start gap-3 cursor-pointer list-none">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{entry.event}</p>
                      <p className="text-xs text-gray-600">{entry.actor}</p>
                      <p className="text-xs text-gray-500">{entry.timestamp}</p>
                    </div>
                  </summary>
                  <div className="ml-5 mt-2 p-3 bg-gray-50 rounded text-xs text-gray-600 space-y-1">
                    <p><strong>IP Address:</strong> {entry.ip}</p>
                    <p><strong>Device:</strong> {entry.device}</p>
                    {entry.method && <p><strong>Method:</strong> {entry.method}</p>}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
