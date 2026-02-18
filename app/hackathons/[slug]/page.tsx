import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";
import { getHackathonBySlug } from "@/data/hackathons";

interface Props {
  params: { slug: string };
}

export default function HackathonPage({ params }: Props) {
  const hackathon = getHackathonBySlug(params.slug);

  if (!hackathon) {
    return (
      <Container>
        <div className="py-24 text-center">
          <h2 className="text-2xl font-semibold">Hackathon not found</h2>
          <p className="text-sm text-gray-500 mt-2">We couldn't find the hackathon you're looking for.</p>
          <div className="mt-6">
            <a href="/" className="text-sm text-gray-500 hover:text-black">
              Return home
            </a>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <FadeIn>
        <div className="py-12">
          <a href="/" className="text-sm text-gray-500 hover:text-black">
            ← Back
          </a>

          <div className="mt-6">
            <div className="flex items-center gap-3 mb-4">
              {hackathon.badge && (
                <span className="inline-block px-3 py-1 rounded-lg bg-black text-white text-xs font-semibold">{hackathon.badge}</span>
              )}
            </div>
            <span className="inline-block text-xs font-medium tracking-widest uppercase text-gray-400">{hackathon.yearOrDate}</span>
            <h1 className="text-3xl sm:text-4xl font-semibold text-black mt-3">
              {hackathon.name} — {hackathon.organization}
            </h1>
            <p className="text-base text-gray-600 mt-4 max-w-3xl">{hackathon.description}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h2 className="text-xl font-semibold text-black">Overview</h2>
                <p className="text-sm text-gray-600 mt-3">{hackathon.overview}</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-black">The Challenge</h2>
                <p className="text-sm text-gray-600 mt-3">{hackathon.challenge}</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-black">Outcome</h2>
                <p className="text-sm text-gray-600 mt-3">{hackathon.outcome}</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-black">Key Learnings</h2>
                <p className="text-sm text-gray-600 mt-3">{hackathon.learnings}</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-black">Tech Stack</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {hackathon.keyTechnologies.map((tech) => (
                    <span key={tech} className="inline-block px-3 py-1 rounded-lg bg-gray-100 text-sm text-gray-700">
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            <aside>
              <div className="rounded-xl border border-gray-100 bg-white p-4">
                <h3 className="text-sm font-medium text-black">My Role</h3>
                <ul className="mt-3 list-disc list-inside text-sm text-gray-600 space-y-2">
                  {hackathon.myRole.map((role) => (
                    <li key={role}>{role}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </FadeIn>
    </Container>
  );
}
