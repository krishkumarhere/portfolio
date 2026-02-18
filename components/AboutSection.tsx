import Section from "./Section";

export default function AboutSection() {
  return (
    <Section id="about" className="border-t border-gray-100">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2 mt-1">
            About
          </p>
          <h2 className="text-2xl font-medium text-black">Who I am</h2>
        </div>

        <div className="lg:col-span-2">
          <p className="text-base text-gray-600 leading-relaxed max-w-xl">
            I&apos;m an AI systems developer with a strong Python background, focused on building practical, end-to-end products. I work on backend logic, automation, and intelligent workflows, and support them with clear, usable web interfaces when required.
          </p>
          <p className="text-base text-gray-600 leading-relaxed max-w-xl mt-4">
            I value clarity in both systems and user experience, and I aim to build solutions that are reliable, scalable, and grounded in real use cases.
          </p>
        </div>
      </div>
    </Section>
  );
}