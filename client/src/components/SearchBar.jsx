import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = 'Search your wardrobe...' }) {
  return (
    <div className="relative flex-1 min-w-[200px]">
      <Search className="w-4 h-4 text-[#858585] absolute left-3.5 top-1/2 -translate-y-1/2" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-9 py-2 bg-white border border-[#E9E8E4] rounded-md text-sm text-[#242424] placeholder:text-[#858585] focus:outline-none focus:border-[#66745B]"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#858585] hover:text-[#242424]"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
