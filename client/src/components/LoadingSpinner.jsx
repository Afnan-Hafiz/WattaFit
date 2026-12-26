export default function LoadingSpinner({ size = 'md', label = '' }) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-10 h-10 border-[3px]',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6">
      <div
        className={`${sizes[size]} border-[#E9E8E4] border-t-[#66745B] rounded-full animate-spin`}
      />
      {label && <p className="text-sm text-[#858585]">{label}</p>}
    </div>
  );
}
