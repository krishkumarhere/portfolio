import Container from "./Container";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16">
      <Container>
        <h2 className="text-2xl font-semibold mb-6">Experience</h2>

        <div className="flex flex-col gap-6">
          <article className="border-l-2 border-gray-200 pl-4 hover:border-black transition-colors duration-150 rounded-sm py-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium">Central Electronics Limited</h3>
                <p className="text-sm text-gray-500">Summer Intern — Summer 2025</p>
              </div>
            </div>
            <ul className="mt-3 list-disc list-inside text-sm text-gray-600 space-y-1">
              <li>Gained exposure to electronics systems, instrumentation, and lab-scale testing workflows in a government research organization.</li>
              <li>Observed real-world engineering practices, documentation standards, and quality-control processes used in public-sector projects.</li>
              <li>Assisted engineers with basic testing, measurements, and technical documentation.</li>
              <li>Learned how large organizations handle compliance, process discipline, and structured engineering workflows.</li>
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}
