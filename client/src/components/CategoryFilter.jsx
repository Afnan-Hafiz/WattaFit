export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1">
      {['All', ...categories].map((cat) => {
        const active = selected === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors border ${
              active
                ? 'bg-[#242424] text-white border-[#242424]'
                : 'bg-white text-[#858585] border-[#E9E8E4] hover:text-[#242424] hover:border-[#242424]/30'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
