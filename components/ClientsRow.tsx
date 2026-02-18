import Container from "./Container";

export default function ClientsRow() {
  const clients = ["Acme", "Nova", "Orbit", "PixelCo", "BrightLab", "StudioX"];

  return (
    <section id="clients" className="py-10">
      <Container>
        <div className="w-full flex items-center justify-center">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 max-w-4xl w-full">
            {clients.map((c) => (
              <div key={c} className="flex items-center justify-center rounded-md border border-gray-100 bg-white/0 py-3 px-2 opacity-80">
                <span className="text-sm text-gray-500">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
