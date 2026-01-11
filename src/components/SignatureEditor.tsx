import { useState } from 'react';
import { ZoomIn, ZoomOut, Grid3x3, Save, Send, Eye, EyeOff, Copy, Trash2, Settings } from 'lucide-react';
import { SignatureField } from './SignatureField';
import { SignaturePropertiesPanel } from './SignaturePropertiesPanel';
import { SignatureModal } from './SignatureModal';

export function SignatureEditor() {
  const [zoom, setZoom] = useState(50); // Start at 50% for mobile
  const [showGrid, setShowGrid] = useState(true);
  const [showPlaceholders, setShowPlaceholders] = useState(true);
  const [selectedField, setSelectedField] = useState<number | null>(1);
  const [showSignatureModal, setShowSignatureModal] = useState(false);
  const [showPropertiesPanel, setShowPropertiesPanel] = useState(false);

  const [signatureFields, setSignatureFields] = useState([
    {
      id: 1,
      label: 'Issuer Signature',
      x: 100,
      y: 450,
      width: 200,
      height: 60,
      assignedSigner: 'Issuer',
      required: true,
      method: 'drawn',
      locked: false,
    },
    {
      id: 2,
      label: 'Recipient Signature',
      x: 450,
      y: 450,
      width: 200,
      height: 60,
      assignedSigner: 'Recipient',
      required: false,
      method: 'typed',
      locked: false,
    },
  ]);

  const signingOrder = [
    { id: 1, name: 'Dr. Sarah Mitchell', email: 'sarah@university.edu', role: 'Issuer', timeout: 7 },
    { id: 2, name: 'John Anderson', email: 'john@example.com', role: 'Recipient', timeout: 14 },
  ];

  const handleFieldUpdate = (id: number, updates: any) => {
    setSignatureFields(fields =>
      fields.map(field => field.id === id ? { ...field, ...updates } : field)
    );
  };

  const handleDuplicateField = () => {
    if (selectedField) {
      const field = signatureFields.find(f => f.id === selectedField);
      if (field) {
        const newField = { ...field, id: Date.now(), x: field.x + 20, y: field.y + 20 };
        setSignatureFields([...signatureFields, newField]);
      }
    }
  };

  const handleDeleteField = () => {
    if (selectedField) {
      setSignatureFields(fields => fields.filter(f => f.id !== selectedField));
      setSelectedField(null);
    }
  };

  return (
    <div className="p-4 md:p-8 h-full">
      {/* Page Header */}
      <div className="mb-4 md:mb-6">
        <h2 className="text-2xl md:text-3xl font-serif font-semibold text-gray-900 mb-1 md:mb-2">Signature Editor</h2>
        <p className="text-sm md:text-base text-gray-600">Place and configure signature fields on your certificate</p>
      </div>

      {/* Certificate Canvas */}
      <div className="flex flex-col bg-white rounded-lg shadow-sm border border-gray-200 h-[calc(100vh-280px)] md:h-[calc(100vh-240px)]">
        {/* Canvas Toolbar */}
        <div className="flex items-center justify-between p-3 md:p-4 border-b border-gray-200">
          <div className="flex items-center gap-1 md:gap-2">
            <button
              onClick={() => setZoom(Math.max(25, zoom - 10))}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4 text-gray-600" />
            </button>
            <span className="text-xs md:text-sm font-medium text-gray-900 min-w-[50px] text-center">{zoom}%</span>
            <button
              onClick={() => setZoom(Math.min(200, zoom + 10))}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4 text-gray-600" />
            </button>
            <div className="w-px h-6 bg-gray-300 mx-1 md:mx-2"></div>
            <button
              onClick={() => setShowGrid(!showGrid)}
              className={`p-2 rounded transition-colors ${showGrid ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100 text-gray-600'}`}
              title="Toggle Grid"
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowPlaceholders(!showPlaceholders)}
              className={`p-2 rounded transition-colors ${showPlaceholders ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100 text-gray-600'}`}
              title="Toggle Placeholders"
            >
              {showPlaceholders ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowPropertiesPanel(true)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded transition-colors"
              title="Settings"
            >
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
            <span className="hidden md:block text-xs md:text-sm text-gray-600 truncate">Certificate_Template.pdf</span>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto bg-gray-100 p-4 md:p-8">
          <div
            className="mx-auto bg-white shadow-lg relative touch-pan-y"
            style={{
              width: `${(8.5 * 96 * zoom) / 100}px`,
              height: `${(11 * 96 * zoom) / 100}px`,
              backgroundImage: showGrid ? 'radial-gradient(circle, #d1d5db 1px, transparent 1px)' : 'none',
              backgroundSize: showGrid ? '20px 20px' : 'auto',
            }}
          >
            {/* Certificate Template Background */}
            <div className="absolute inset-0 p-4 md:p-12 border-4 md:border-8 border-double border-green-700">
              <div className="h-full border border-yellow-600 p-4 md:p-8 flex flex-col items-center justify-between">
                <div className="text-center">
                  <div className="w-12 h-12 md:w-20 md:h-20 mx-auto mb-2 md:mb-4 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center">
                    <span className="text-white text-lg md:text-2xl">★</span>
                  </div>
                  <h1 className="text-xl md:text-4xl font-serif font-semibold text-gray-900 mb-1 md:mb-2">Certificate of Excellence</h1>
                  <p className="text-xs md:text-sm text-gray-600">This is to certify that</p>
                </div>
                
                <div className="text-center my-4 md:my-8">
                  <p className="font-script text-2xl md:text-5xl text-gray-900 mb-2 md:mb-4">John Anderson</p>
                  <p className="text-xs md:text-base text-gray-700">has successfully completed the</p>
                  <p className="text-sm md:text-xl font-semibold text-gray-900 mt-1 md:mt-2">Leadership Excellence Program</p>
                </div>

                <div className="w-full flex justify-between items-end text-xs md:text-sm">
                  <div className="text-center">
                    <div className="border-t border-gray-400 pt-2 w-32 md:w-48">
                      <p className="text-gray-600">Date</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="border-t border-gray-400 pt-2 w-32 md:w-48">
                      <p className="text-gray-600">Authorized Signature</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Signature Fields */}
            {showPlaceholders && signatureFields.map((field) => (
              <SignatureField
                key={field.id}
                field={field}
                isSelected={selectedField === field.id}
                zoom={zoom}
                onClick={() => setSelectedField(field.id)}
                onUpdate={(updates) => handleFieldUpdate(field.id, updates)}
              />
            ))}
          </div>
        </div>

        {/* Canvas Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between p-3 md:p-4 border-t border-gray-200 bg-gray-50 gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={handleDuplicateField}
              disabled={!selectedField}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 text-xs md:text-sm border border-gray-300 rounded-lg hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Copy className="w-4 h-4" />
              <span className="hidden sm:inline">Duplicate</span>
            </button>
            <button
              onClick={handleDeleteField}
              disabled={!selectedField}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 text-xs md:text-sm border border-gray-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">Delete</span>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-xs md:text-sm border border-gray-300 rounded-lg hover:bg-white transition-colors">
              <Save className="w-4 h-4" />
              <span>Save</span>
            </button>
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-xs md:text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Properties Panel */}
      <div className="hidden lg:block fixed right-8 top-32 bottom-8 w-96 z-10">
        <SignaturePropertiesPanel
          selectedField={selectedField ? signatureFields.find(f => f.id === selectedField) : null}
          signingOrder={signingOrder}
          onFieldUpdate={(updates) => selectedField && handleFieldUpdate(selectedField, updates)}
          onAddSignature={() => setShowSignatureModal(true)}
        />
      </div>

      {/* Mobile Properties Panel as Modal */}
      {showPropertiesPanel && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg max-h-[90vh] overflow-y-auto">
            <SignaturePropertiesPanel
              selectedField={selectedField ? signatureFields.find(f => f.id === selectedField) : null}
              signingOrder={signingOrder}
              onFieldUpdate={(updates) => selectedField && handleFieldUpdate(selectedField, updates)}
              onAddSignature={() => setShowSignatureModal(true)}
              onClose={() => setShowPropertiesPanel(false)}
              isMobile={true}
            />
          </div>
        </div>
      )}

      {/* Signature Modal */}
      {showSignatureModal && (
        <SignatureModal onClose={() => setShowSignatureModal(false)} />
      )}
    </div>
  );
}
