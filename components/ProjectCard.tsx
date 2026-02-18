"use client";

import Link from "next/link";
import { Project } from "@/data/projects";
import { useEffect, useRef, useState } from "react";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [style, setStyle] = useState({ transform: "scale(1) translateY(0px)" });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const thresholds = Array.from({ length: 101 }, (_, i) => i / 100);
    const obs = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        const r = e.intersectionRatio ?? 0;
        const scale = 0.99 + r * 0.02; // 0.99 -> 1.01
        const ty = Math.round((1 - r) * 6); // small translate while entering
        // update transform smoothly
        requestAnimationFrame(() => setStyle({ transform: `scale(${scale}) translateY(${ty}px)` }));
      },
      { threshold: thresholds }
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <Link href={`/projects/${project.slug}`} className="group block" aria-label={`View project: ${project.title}`}>
      <article ref={ref as any} style={style} className="relative glass-card border border-gray-200 rounded-xl p-6 sm:p-8 shadow-sm transform transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-lg cursor-pointer">
        <div className="absolute top-4 right-4 text-xs text-gray-300">{String((index ?? 0) + 1).padStart(2, "0")}</div>

        <div className="w-full aspect-video bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg border border-gray-700 mb-6 flex flex-col items-center justify-center overflow-hidden p-6">
          <div className="text-center">
            <p className="text-xs text-gray-400 tracking-widest uppercase mb-4">Tech Stack</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {project.techStack.slice(0, 3).map((tech, idx) => (
                <span key={idx} className="text-xs font-medium text-gray-300 bg-gray-700/50 px-2.5 py-1.5 rounded-md border border-gray-600">
                  {tech}
                </span>
              ))}
              {project.techStack.length > 3 && (
                <span className="text-xs font-medium text-gray-400 px-2.5 py-1.5">
                  +{project.techStack.length - 3} more
                </span>
              )}
            </div>
          </div>
        </div>

        <span className="inline-block text-xs font-medium tracking-widest uppercase text-gray-400 mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />
          {project.tag}
        </span>

        <h3 className="text-xl font-semibold text-black mb-3">{project.title}</h3>

        <p className="text-sm text-gray-500 leading-relaxed mb-6">{project.shortDescription}</p>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-black group-hover:gap-2 transition-all duration-200">
          View project
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
        </span>
      </article>
    </Link>
  );
}