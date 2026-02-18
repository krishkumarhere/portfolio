"use client";

export default function MarqueeStrip() {
  const text = "Web UI Design · Figma · Responsive Layout · Client Work · Developer Handoff · Conversion Design · ";

  return (
    <div className="w-full border-t border-b border-gray-100 py-3 overflow-hidden">
      <div className="whitespace-nowrap animate-marquee text-xs tracking-widest uppercase text-gray-300">
        <span className="inline-block pr-8">{text}</span>
        <span className="inline-block pr-8">{text}</span>
        <span className="inline-block pr-8">{text}</span>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee { animation: marquee 60s linear infinite; }
      `}</style>
    </div>
  );
}
