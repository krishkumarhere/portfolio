"use client";

import Container from "./Container";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-gray-800">
      <Container>
        <nav className="flex items-center justify-between h-16">
          <a href="/" className="text-sm font-semibold tracking-tight text-white hover:opacity-60 transition-opacity duration-200">Portfolio</a>

          <ul className="flex items-center gap-8">
            <li><a href="/#projects" className="text-sm text-gray-400 hover:text-white transition-colors duration-200">Work</a></li>
            <li><a href="/#experience" className="text-sm text-gray-400 hover:text-white transition-colors duration-200">Experience</a></li>
            <li><a href="/#education" className="text-sm text-gray-400 hover:text-white transition-colors duration-200">Education</a></li>
            <li><a href="/#about" className="text-sm text-gray-400 hover:text-white transition-colors duration-200">About</a></li>
            <li><a href="/#footer" className="text-sm text-gray-400 hover:text-white transition-colors duration-200">Contact</a></li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}