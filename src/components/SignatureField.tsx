import { Lock, AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface SignatureFieldProps {
  field: {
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
  };
  isSelected: boolean;
  zoom: number;
  onClick: () => void;
  onUpdate: (updates: any) => void;
}

export function SignatureField({ field, isSelected, zoom, onClick, onUpdate }: SignatureFieldProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const scale = zoom / 100;

  const handleMouseDown = (e: React.MouseEvent) => {
    if (field.locked) return;
    e.stopPropagation();
    onClick();
    setIsDragging(true);
    setDragStart({ x: e.clientX - field.x * scale, y: e.clientY - field.y * scale });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || field.locked) return;
    const newX = (e.clientX - dragStart.x) / scale;
    const newY = (e.clientY - dragStart.y) / scale;
    onUpdate({ x: Math.max(0, newX), y: Math.max(0, newY) });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Add/remove mouse event listeners
  if (isDragging) {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  } else {
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  }

  return (
    <div
      onMouseDown={handleMouseDown}
      style={{
        position: 'absolute',
        left: `${field.x * scale}px`,
        top: `${field.y * scale}px`,
        width: `${field.width * scale}px`,
        height: `${field.height * scale}px`,
        cursor: field.locked ? 'not-allowed' : 'move',
      }}
      className={`group border-2 border-dashed rounded transition-all ${
        isSelected
          ? 'border-green-600 bg-green-50 bg-opacity-30'
          : field.locked
          ? 'border-gray-400 bg-gray-100 bg-opacity-30'
          : 'border-blue-400 bg-blue-50 bg-opacity-20 hover:border-blue-600'
      }`}
    >
      {/* Field Label & Badges */}
      <div className="absolute -top-6 left-0 flex items-center gap-2">
        <span className="text-xs font-medium text-gray-700 bg-white px-2 py-1 rounded shadow-sm border border-gray-200">
          {field.label}
        </span>
        {field.required && (
          <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            Required
          </span>
        )}
        {field.locked && (
          <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded flex items-center gap-1">
            <Lock className="w-3 h-3" />
          </span>
        )}
      </div>

      {/* Signer Badge */}
      <div className="absolute -bottom-5 right-0">
        <span className="text-xs bg-green-600 text-white px-2 py-1 rounded shadow-sm">
          {field.assignedSigner}
        </span>
      </div>

      {/* Resize Handles (when selected and not locked) */}
      {isSelected && !field.locked && (
        <>
          <div className="absolute -top-1 -left-1 w-3 h-3 bg-green-600 border-2 border-white rounded-full"></div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-600 border-2 border-white rounded-full"></div>
          <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-green-600 border-2 border-white rounded-full"></div>
          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-600 border-2 border-white rounded-full"></div>
        </>
      )}

      {/* Field Content Preview */}
      <div className="h-full flex items-center justify-center p-2">
        <span className="text-xs text-gray-500 text-center">
          {field.method === 'typed' ? 'Typed Signature' : field.method === 'drawn' ? 'Drawn Signature' : 'Signature'}
        </span>
      </div>
    </div>
  );
}
