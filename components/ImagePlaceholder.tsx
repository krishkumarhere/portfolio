export default function ImagePlaceholder({ index, tall = false }: { index: number; tall?: boolean }) {
  const labels = ["Full Layout", "Detail View", "Mobile View", "Component Detail"];
  const label = labels[index] ?? `View ${index + 1}`;

  return (
    <div
      className={`w-full rounded-xl border border-gray-100 bg-gray-50 flex flex-col items-center justify-center gap-3 ${tall ? "h-[480px] sm:h-[560px]" : "h-[320px] sm:h-[400px]"}`}
      role="img"
      aria-label={`Project image: ${label}`}
    >
      <div className="w-8 h-8 border border-gray-200 rounded-md flex items-center justify-center">
        <span className="text-gray-300 text-xs">↑</span>
      </div>
      <span className="text-xs text-gray-300 tracking-widest uppercase">{label}</span>
    </div>
  );
}