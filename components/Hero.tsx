"use client";

import Container from "./Container";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Hero() {
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onScroll() {
      const node = profileRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;
      const diff = (viewportCenter - center) / 20; // subtle movement
      const clamped = Math.max(-20, Math.min(20, diff));
      node.style.transform = `translateY(${clamped}px)`;
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      const node = profileRef.current;
      if (node) node.style.transform = "";
    };
  }, []);

  return (
    <section className="min-h-screen flex items-center pt-16">
      <Container>
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left column */}
          <div className="order-2 lg:order-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
              <span className="text-xs text-gray-400 tracking-wide">Available for new projects</span>
            </div>

            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-black tracking-tight">Krish Kumar</h2>
              <h1 className="text-5xl sm:text-6xl font-semibold leading-tight text-black">AI SYSTEM ENGINEER</h1>
            </div>

            <p className="text-base text-gray-500 max-w-xl leading-relaxed">I work primarily with Python and AI to build real products, supported by clear and functional web interfaces.</p>

            <div className="mt-6 flex items-center gap-4 flex-wrap">
              <a href="#projects" className="px-5 py-2.5 rounded-lg bg-black text-white text-sm font-medium hover:bg-gray-900 transition-colors duration-200">View Work</a>

              <a href="/api/resume" className="px-5 py-2.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:border-black transition-colors duration-200">Download Resume</a>
            </div>

            <div className="flex items-center gap-4 mt-4">
              <a href="https://github.com/krishkumarhere" className="text-xs text-gray-400 hover:text-black">GitHub</a>
              <a href="https://www.linkedin.com/in/krishkr16" className="text-xs text-gray-400 hover:text-black">LinkedIn</a>
              <a href="https://leetcode.com/u/krishhhhhere/" className="text-xs text-gray-400 hover:text-black">LeetCode</a>
            </div>
          </div>

          {/* Right column */}
          <div className="relative flex items-center justify-center order-1 lg:order-2">
            <div className="relative">
              <div ref={profileRef} className="w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden transform transition-transform duration-300 hover:scale-[1.02]">
                <Image src="/profile.jpg" alt="Krish" width={400} height={400} className="rounded-full object-cover w-full h-full" />
              </div>

              <div className="absolute -top-6 -left-6 lg:-top-8 lg:-left-8 bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm transform transition-all duration-200 hover:scale-105 hover:shadow-md">
                <div className="text-xs font-medium text-black">Open to work</div>
                <div className="text-xs text-gray-400 mt-1"></div>
              </div>

              <div className="absolute -bottom-6 -right-6 lg:-bottom-8 lg:-right-8 bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm transform transition-all duration-200 hover:scale-105 hover:shadow-md">
                <div className="text-xs font-medium text-black">3+ Projects</div>
                <div className="text-xs text-gray-400 mt-1">Delivered</div>
              </div>

              <div className="absolute -bottom-6 left-8 lg:-bottom-10 lg:left-12 bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm transform transition-all duration-200 hover:scale-105 hover:shadow-md">
                <div className="text-xs font-medium text-black">Python</div>
                <div className="text-xs text-gray-400 mt-1">Primary tools</div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}