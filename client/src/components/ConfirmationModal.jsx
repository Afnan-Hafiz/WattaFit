import { X } from 'lucide-react';

export default function ConfirmationModal({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4">
      <div className="bg-white border border-[#E9E8E4] rounded-lg max-w-md w-full p-6 shadow-lg">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-medium text-[#242424]">{title}</h3>
          <button onClick={onCancel} className="text-[#858585] hover:text-[#242424]">
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-[#858585] mb-6 leading-relaxed">{message}</p>
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-[#242424] border border-[#E9E8E4] rounded-md hover:bg-[#F8F7F4] transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`px-4 py-2 text-sm font-medium text-white rounded-md transition-colors disabled:opacity-50 ${
              danger
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-[#66745B] hover:bg-[#55614B]'
            }`}
          >
            {loading ? 'Processing...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
