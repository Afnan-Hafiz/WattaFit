import { Bookmark, Trash2, RefreshCw } from 'lucide-react';

export default function OutfitCard({
  outfit,
  isSaved = false,
  onSave,
  onDelete,
  onRegenerate,
  saving = false,
}) {
  const items = outfit.items?.map((entry) => entry.clothingItem || entry) || [];

  return (
    <div className="bg-white border border-[#E9E8E4] rounded-lg p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 bg-[#F8F7F4] border border-[#E9E8E4] rounded text-[11px] font-medium text-[#66745B]">
                {outfit.occasion}
              </span>
              <span className="px-2.5 py-0.5 bg-[#F8F7F4] border border-[#E9E8E4] rounded text-[11px] font-medium text-[#858585]">
                {outfit.style}
              </span>
            </div>
            <h3 className="text-base font-medium text-[#242424]">{outfit.name}</h3>
          </div>
          {onDelete && (
            <button
              onClick={() => onDelete(outfit)}
              title="Delete outfit"
              className="p-1.5 text-[#858585] hover:text-red-600 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          {items.map((item) => (
            <div key={item.id} className="bg-[#F8F7F4] border border-[#E9E8E4] rounded-md overflow-hidden">
              <div className="aspect-square">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-2">
                <p className="text-xs font-medium text-[#242424] truncate">{item.name}</p>
                <p className="text-[11px] text-[#858585] truncate">{item.category}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-sm text-[#858585] leading-relaxed mb-5 bg-[#F8F7F4] p-3 rounded-md border border-[#E9E8E4]">
          {outfit.explanation}
        </p>
      </div>

      {(onSave || onRegenerate) && (
        <div className="flex items-center gap-3 pt-2 border-t border-[#E9E8E4]">
          {onSave && !isSaved && (
            <button
              onClick={() => onSave(outfit)}
              disabled={saving}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#66745B] hover:bg-[#55614B] text-white text-sm font-medium rounded-md transition-colors disabled:opacity-50"
            >
              <Bookmark className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Outfit'}
            </button>
          )}
          {onRegenerate && (
            <button
              onClick={onRegenerate}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-[#E9E8E4] hover:bg-[#F8F7F4] text-[#242424] text-sm font-medium rounded-md transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Generate Another
            </button>
          )}
        </div>
      )}
    </div>
  );
}
