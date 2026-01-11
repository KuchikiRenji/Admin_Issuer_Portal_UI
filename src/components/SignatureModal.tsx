import { useState, useRef } from 'react';
import { X, Trash2, Undo, Upload, Type, PenTool, Shield } from 'lucide-react';

interface SignatureModalProps {
  onClose: () => void;
}

export function SignatureModal({ onClose }: SignatureModalProps) {
  const [activeTab, setActiveTab] = useState<'draw' | 'upload' | 'type' | 'certificate'>('draw');
  const [isDrawing, setIsDrawing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [typedSignature, setTypedSignature] = useState('');
  const [selectedFont, setSelectedFont] = useState('script');

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const getFontClass = () => {
    const fonts = {
      script: 'font-script',
      serif: 'font-serif',
      sans: 'font-sans',
    };
    return fonts[selectedFont as keyof typeof fonts] || 'font-script';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-lg shadow-xl w-full sm:max-w-3xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-4 md:p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-lg md:text-xl font-serif font-semibold text-gray-900">Add Signature</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 px-4 md:px-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('draw')}
            className={`flex items-center gap-2 px-3 md:px-4 py-3 border-b-2 transition-colors whitespace-nowrap text-sm md:text-base ${
              activeTab === 'draw'
                ? 'border-green-600 text-green-700'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <PenTool className="w-4 h-4" />
            Draw
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex items-center gap-2 px-3 md:px-4 py-3 border-b-2 transition-colors whitespace-nowrap text-sm md:text-base ${
              activeTab === 'upload'
                ? 'border-green-600 text-green-700'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Upload className="w-4 h-4" />
            Upload
          </button>
          <button
            onClick={() => setActiveTab('type')}
            className={`flex items-center gap-2 px-3 md:px-4 py-3 border-b-2 transition-colors whitespace-nowrap text-sm md:text-base ${
              activeTab === 'type'
                ? 'border-green-600 text-green-700'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Type className="w-4 h-4" />
            Type
          </button>
          <button
            onClick={() => setActiveTab('certificate')}
            className={`flex items-center gap-2 px-3 md:px-4 py-3 border-b-2 transition-colors whitespace-nowrap text-sm md:text-base ${
              activeTab === 'certificate'
                ? 'border-green-600 text-green-700'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span className="hidden sm:inline">Certificate</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {/* Draw Tab */}
          {activeTab === 'draw' && (
            <div className="space-y-4">
              <p className="text-xs md:text-sm text-gray-600">Draw your signature using your finger or mouse</p>
              <div className="border-2 border-gray-300 rounded-lg overflow-hidden bg-white touch-none">
                <canvas
                  ref={canvasRef}
                  width={window.innerWidth < 640 ? 340 : 700}
                  height={window.innerWidth < 640 ? 200 : 300}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  className="w-full cursor-crosshair"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={clearCanvas}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear
                </button>
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  <Undo className="w-4 h-4" />
                  Undo
                </button>
              </div>
            </div>
          )}

          {/* Upload Tab */}
          {activeTab === 'upload' && (
            <div className="space-y-4">
              <p className="text-xs md:text-sm text-gray-600">Upload an image of your signature (PNG, JPG, or SVG)</p>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 md:p-12 text-center hover:border-green-500 transition-colors cursor-pointer">
                <Upload className="w-10 h-10 md:w-12 md:h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-sm font-medium text-gray-900 mb-1">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500">PNG, JPG, SVG up to 5MB</p>
                <input type="file" accept="image/*" className="hidden" />
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 md:p-4">
                <p className="text-xs md:text-sm text-blue-800">
                  <strong>Tip:</strong> For best results, use a high-contrast image with a transparent or white background.
                </p>
              </div>
            </div>
          )}

          {/* Type Tab */}
          {activeTab === 'type' && (
            <div className="space-y-4">
              <p className="text-xs md:text-sm text-gray-600">Type your name and choose a font style</p>
              <div>
                <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Your Name</label>
                <input
                  type="text"
                  value={typedSignature}
                  onChange={(e) => setTypedSignature(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm md:text-base"
                />
              </div>
              <div>
                <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Font Style</label>
                <select
                  value={selectedFont}
                  onChange={(e) => setSelectedFont(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm md:text-base"
                >
                  <option value="script">Elegant Script</option>
                  <option value="serif">Classic Serif</option>
                  <option value="sans">Modern Sans</option>
                </select>
              </div>
              <div className="border-2 border-gray-300 rounded-lg p-8 md:p-12 bg-white">
                <p className={`text-3xl md:text-5xl text-center text-gray-900 ${getFontClass()}`}>
                  {typedSignature || 'Your signature preview'}
                </p>
              </div>
            </div>
          )}

          {/* Certificate Tab */}
          {activeTab === 'certificate' && (
            <div className="space-y-4">
              <p className="text-xs md:text-sm text-gray-600">Use a digital certificate (PKI) to sign documents securely</p>
              <div className="border-2 border-gray-300 rounded-lg p-6 md:p-8 text-center">
                <Shield className="w-12 h-12 md:w-16 md:h-16 text-gray-400 mx-auto mb-4" />
                <p className="font-medium text-gray-900 mb-2 text-sm md:text-base">Select Digital Certificate</p>
                <p className="text-xs md:text-sm text-gray-600 mb-4">Choose from your installed certificates or import a new one</p>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                  Browse Certificates
                </button>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 md:p-4">
                <p className="text-xs md:text-sm text-yellow-800">
                  <strong>Note:</strong> Digital certificates provide the highest level of security and legal validity for electronic signatures.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 md:p-6 border-t border-gray-200 flex flex-col sm:flex-row justify-end gap-3 bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors text-sm md:text-base"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm md:text-base"
          >
            Save Signature
          </button>
        </div>
      </div>
    </div>
  );
}