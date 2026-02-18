import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";
import Image from "next/image";
import { getProjectBySlug } from "@/data/projects";

interface Props {
  params: { slug: string };
}

export default function ProjectPage({ params }: Props) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return (
      <Container>
        <div className="py-24 text-center">
          <h2 className="text-2xl font-semibold">Project not found</h2>
          <p className="text-sm text-gray-500 mt-2">We couldn't find the project you're looking for.</p>
          <div className="mt-6">
            <a href="/" className="text-sm text-gray-500 hover:text-black">Return home</a>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <FadeIn>
        <div className="py-12">
          <a href="/" className="text-sm text-gray-500 hover:text-black">← Back</a>

          <div className="mt-6">
            <span className="inline-block text-xs font-medium tracking-widest uppercase text-gray-400">{project.tag}</span>
            <h1 className="text-3xl sm:text-4xl font-semibold text-black mt-3">{project.title}</h1>
            <p className="text-base text-gray-500 mt-4 max-w-3xl">{project.shortDescription}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <div className="w-full aspect-[16/9] bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-center">
                <Image src="/profile.jpg" alt={project.title} width={1200} height={675} className="object-cover rounded-2xl" />
              </div>

              <div className="mt-8 space-y-8">
                <section>
                  <h2 className="text-xl font-semibold text-black">Overview</h2>
                  <p className="text-sm text-gray-600 mt-3">{project.overview}</p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-black">The Problem</h2>
                  <p className="text-sm text-gray-600 mt-3">{project.problem}</p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-black">Key Decisions</h2>
                  <p className="text-sm text-gray-600 mt-3">{project.keyDecisions}</p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-black">Outcome</h2>
                  <p className="text-sm text-gray-600 mt-3">{project.outcome}</p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-black">Tech Stack</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="inline-block px-3 py-1 rounded-lg bg-gray-100 text-sm text-gray-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>
              </div>
            </div>

            <aside>
              <div className="rounded-xl border border-gray-100 bg-white p-4">
                <h3 className="text-sm font-medium text-black">My Role</h3>
                <ul className="mt-3 list-disc list-inside text-sm text-gray-600 space-y-2">
                  {project.role.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>

                <div className="mt-6">
                  <h4 className="text-sm font-medium text-black">Images</h4>
                  <p className="text-xs text-gray-400 mt-1">{project.images} images in this case study</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </FadeIn>
    </Container>
  );
}