import { Edit2, Trash2 } from 'lucide-react';

export default function ClothingCard({ item, onEdit, onDelete }) {
  return (
    <div className="group bg-white border border-[#E9E8E4] rounded-lg overflow-hidden hover:border-[#66745B]/50 transition-all">
      <div className="aspect-[4/5] bg-[#F8F7F4] relative overflow-hidden">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
        />
        <div className="absolute top-2.5 right-2.5 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          {onEdit && (
            <button
              onClick={() => onEdit(item)}
              title="Edit item"
              className="p-2 bg-white/90 backdrop-blur-sm border border-[#E9E8E4] rounded-md text-[#242424] hover:text-[#66745B]"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(item)}
              title="Delete item"
              className="p-2 bg-white/90 backdrop-blur-sm border border-[#E9E8E4] rounded-md text-[#242424] hover:text-red-600"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 bg-white/90 backdrop-blur-sm border border-[#E9E8E4] rounded text-[11px] font-medium text-[#242424]">
          {item.category}
        </span>
      </div>
      <div className="p-3.5">
        <h3 className="text-sm font-medium text-[#242424] truncate">{item.name}</h3>
        <p className="text-xs text-[#858585] mt-0.5 truncate">
          {item.primaryColor} · {item.style}
        </p>
      </div>
    </div>
  );
}
