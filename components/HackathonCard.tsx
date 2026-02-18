"use client";

import Link from "next/link";
import { Hackathon } from "@/data/hackathons";

interface HackathonCardProps {
  hackathon: Hackathon;
  index?: number;
}

export default function HackathonCard({ hackathon, index }: HackathonCardProps) {
  return (
    <Link
      href={`/hackathons/${hackathon.slug}`}
      className="group block"
      aria-label={`View hackathon: ${hackathon.name}`}
    >
      <article className="relative border border-gray-200 rounded-xl p-6 sm:p-8 shadow-sm transform transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-lg cursor-pointer hover:border-black">
        <div className="absolute top-4 right-4 text-xs text-gray-300">{String((index ?? 0) + 1).padStart(2, "0")}</div>

        <div className="mb-4">
          <h3 className="text-lg font-semibold text-black">{hackathon.name}</h3>
          <p className="text-sm text-gray-500 mt-1">{hackathon.organization}</p>
          <p className="text-xs text-gray-400 mt-1">{hackathon.yearOrDate}</p>
        </div>

        <p className="text-sm text-gray-600 leading-relaxed mb-6">{hackathon.description}</p>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-black group-hover:gap-2 transition-all duration-200">
          View details
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
        </span>
      </article>
    </Link>
  );
}
