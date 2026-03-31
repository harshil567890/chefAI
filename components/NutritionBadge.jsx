export default function NutritionBadge({ label, value, color }) {
  return (
    <div className={`px-3 py-1.5 rounded-lg border flex flex-col items-center min-w-[70px] ${color}`}>
      <span className="text-[10px] uppercase font-bold tracking-wider opacity-80 mb-0.5">{label}</span>
      <span className="text-sm font-semibold">{value}</span>
    </div>
  );
}
