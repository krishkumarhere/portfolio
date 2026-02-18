import Container from "./Container";

export default function StatsSection() {
  const stats = [
    { value: "3+", label: "Projects" },
    { value: "2+", label: "Years Learning" },
    { value: "5+", label: "Tools Mastered" },
    { value: "100%", label: "Client Focus" },
  ];

  return (
    <section className="w-full py-16 border-t border-b border-gray-100">
      <Container>
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex-1 text-center ${i < stats.length - 1 ? "pr-6" : ""}`}>
              <div className="text-5xl font-semibold text-black">{s.value}</div>
              <div className="text-sm text-gray-400 mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
