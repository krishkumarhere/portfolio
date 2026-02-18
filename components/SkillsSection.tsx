import Section from "./Section";

export default function SkillsSection() {
  const groups: Record<string, { [key: string]: string }> = {
    "Core Engineering": {
      "Python": "Production systems",
      "System Architecture": "Scalable design",
      "Object-Oriented Programming": "Design patterns",
    },
    "AI & Intelligent Systems": {
      "Machine Learning": "Model development",
      "Multi-Agent Systems": "Autonomous coordination",
      "LLM Integration": "NLP applications",
    },
    "Backend, Tools & Collaboration": {
      "REST APIs": "Backend development",
      "Git & DevOps": "Version control & deployment",
      "Problem Solving": "Algorithm optimization",
    },
  };

  return (
    <Section id="skills" className="border-t border-gray-100">
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">Expertise</p>
        <h2 className="text-2xl font-medium text-black">Skills</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(groups).map(([category, skills]) => (
          <div key={category}>
            <h3 className="text-sm font-medium mb-3">{category}</h3>
            <div className="flex flex-col gap-3">
              {Object.entries(skills).map(([skill, descriptor]) => (
                <div
                  key={skill}
                  className="rounded-lg border border-gray-200 bg-white px-4 py-3 hover:border-black transition-colors duration-150"
                >
                  <div className="text-sm font-medium text-black">{skill}</div>
                  <div className="text-xs text-gray-400 mt-1">{descriptor}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
