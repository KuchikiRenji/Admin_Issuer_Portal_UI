import { Lock, Unlock, PenTool, Type, Upload as UploadIcon, Shield, GripVertical, X } from 'lucide-react';

interface SignaturePropertiesPanelProps {
  selectedField: {
    id: number;
    label: string;
    x: number;
    y: number;
    width: number;
    height: number;
    assignedSigner: string;
    required: boolean;
    method: string;
    locked: boolean;
  } | null;
  signingOrder: Array<{
    id: number;
    name: string;
    email: string;
    role: string;
    timeout: number;
  }>;
  onFieldUpdate: (updates: any) => void;
  onAddSignature: () => void;
  onClose?: () => void;
  isMobile?: boolean;
}

export function SignaturePropertiesPanel({
  selectedField,
  signingOrder,
  onFieldUpdate,
  onAddSignature,
  onClose,
  isMobile = false,
}: SignaturePropertiesPanelProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full overflow-y-auto">
      {/* Properties Panel Header */}
      <div className="p-4 md:p-6 border-b border-gray-200 bg-gradient-to-br from-green-50 to-yellow-50 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <h3 className="text-base md:text-lg font-serif font-semibold text-gray-900">Properties & Workflow</h3>
          {isMobile && onClose && (
            <button onClick={onClose} className="p-2 hover:bg-white rounded-lg transition-colors">
              <X className="w-5 h-5 text-gray-600" />
            </button>
          )}
        </div>
      </div>

      {selectedField ? (
        <>
          {/* Field Properties */}
          <div className="p-4 md:p-6 border-b border-gray-200">
            <h4 className="text-xs md:text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Signature Field Settings
            </h4>
            
            <div className="space-y-4">
              {/* Field Label */}
              <div>
                <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Field Label</label>
                <input
                  type="text"
                  value={selectedField.label}
                  onChange={(e) => onFieldUpdate({ label: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-xs md:text-sm"
                />
              </div>

              {/* Assigned Signer */}
              <div>
                <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Assigned Signer</label>
                <select
                  value={selectedField.assignedSigner}
                  onChange={(e) => onFieldUpdate({ assignedSigner: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-xs md:text-sm"
                >
                  <option value="Issuer">Issuer</option>
                  <option value="Recipient">Recipient</option>
                  <option value="Witness">Witness</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Signing Method */}
              <div>
                <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Signing Method</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onFieldUpdate({ method: 'drawn' })}
                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg border-2 transition-colors text-xs md:text-sm ${
                      selectedField.method === 'drawn'
                        ? 'border-green-600 bg-green-50 text-green-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <PenTool className="w-4 h-4" />
                    <span className="hidden sm:inline">Draw</span>
                  </button>
                  <button
                    onClick={() => onFieldUpdate({ method: 'upload' })}
                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg border-2 transition-colors text-xs md:text-sm ${
                      selectedField.method === 'upload'
                        ? 'border-green-600 bg-green-50 text-green-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <UploadIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">Upload</span>
                  </button>
                  <button
                    onClick={() => onFieldUpdate({ method: 'typed' })}
                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg border-2 transition-colors text-xs md:text-sm ${
                      selectedField.method === 'typed'
                        ? 'border-green-600 bg-green-50 text-green-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <Type className="w-4 h-4" />
                    <span className="hidden sm:inline">Type</span>
                  </button>
                  <button
                    onClick={() => onFieldUpdate({ method: 'digital' })}
                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg border-2 transition-colors text-xs md:text-sm ${
                      selectedField.method === 'digital'
                        ? 'border-green-600 bg-green-50 text-green-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <Shield className="w-4 h-4" />
                    <span className="hidden sm:inline">Digital</span>
                  </button>
                </div>
              </div>

              {/* Typed Signature Font (if method is typed) */}
              {selectedField.method === 'typed' && (
                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Font Style</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-xs md:text-sm">
                    <option>Elegant Script</option>
                    <option>Classic Serif</option>
                    <option>Modern Sans</option>
                    <option>Signature Style</option>
                  </select>
                  <div className="mt-2 p-3 bg-gray-50 rounded border border-gray-200">
                    <p className="font-script text-xl md:text-2xl text-center text-gray-900">Preview Signature</p>
                  </div>
                </div>
              )}

              {/* Position & Size */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">X Position</label>
                  <input
                    type="number"
                    value={Math.round(selectedField.x)}
                    onChange={(e) => onFieldUpdate({ x: parseInt(e.target.value) })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-xs md:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Y Position</label>
                  <input
                    type="number"
                    value={Math.round(selectedField.y)}
                    onChange={(e) => onFieldUpdate({ y: parseInt(e.target.value) })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-xs md:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Width</label>
                  <input
                    type="number"
                    value={selectedField.width}
                    onChange={(e) => onFieldUpdate({ width: parseInt(e.target.value) })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-xs md:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Height</label>
                  <input
                    type="number"
                    value={selectedField.height}
                    onChange={(e) => onFieldUpdate({ height: parseInt(e.target.value) })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-xs md:text-sm"
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 text-xs md:text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={selectedField.required}
                    onChange={(e) => onFieldUpdate({ required: e.target.checked })}
                    className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                  />
                  Required field
                </label>
                <button
                  onClick={() => onFieldUpdate({ locked: !selectedField.locked })}
                  className={`flex items-center gap-1 px-3 py-1 rounded text-xs transition-colors ${
                    selectedField.locked
                      ? 'bg-gray-200 text-gray-700'
                      : 'bg-green-100 text-green-700'
                  }`}
                >
                  {selectedField.locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                  {selectedField.locked ? 'Locked' : 'Unlocked'}
                </button>
              </div>

              {/* Add Signature Button */}
              <button
                onClick={onAddSignature}
                className="w-full mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-xs md:text-sm font-medium"
              >
                Configure Signature
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="p-4 md:p-6 border-b border-gray-200">
          <p className="text-xs md:text-sm text-gray-500 text-center">Select a signature field to edit its properties</p>
        </div>
      )}

      {/* Approval Workflow */}
      <div className="p-4 md:p-6">
        <h4 className="text-xs md:text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
          Signing Order
        </h4>
        <div className="space-y-3">
          {signingOrder.map((signer, index) => (
            <div
              key={signer.id}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
            >
              <GripVertical className="w-4 h-4 text-gray-400 cursor-move hidden sm:block" />
              <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-br from-green-500 to-yellow-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                {index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs md:text-sm font-medium text-gray-900 truncate">{signer.name}</p>
                <p className="text-xs text-gray-600 truncate">{signer.email}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-600">{signer.role}</p>
                <p className="text-xs text-gray-500">{signer.timeout}d</p>
              </div>
            </div>
          ))}
          <button className="w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-xs md:text-sm text-gray-600 hover:border-green-500 hover:text-green-700 transition-colors">
            + Add New Signer
          </button>
        </div>
      </div>
    </div>
  );
}