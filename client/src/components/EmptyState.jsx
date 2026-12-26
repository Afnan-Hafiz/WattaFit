export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 bg-white border border-[#E9E8E4] rounded-lg">
      {Icon && (
        <div className="w-12 h-12 rounded-full bg-[#F8F7F4] border border-[#E9E8E4] flex items-center justify-center mb-4 text-[#66745B]">
          <Icon className="w-5 h-5" />
        </div>
      )}
      <h3 className="text-lg font-medium text-[#242424] mb-1">{title}</h3>
      <p className="text-sm text-[#858585] max-w-md mb-6">{description}</p>
      {action}
    </div>
  );
}
