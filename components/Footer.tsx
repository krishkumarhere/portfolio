import Container from "./Container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="border-t border-gray-100 py-12">
      <Container>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="w-full sm:w-1/2">
            <div className="text-6xl font-semibold text-gray-100 select-none">Krish Kumar</div>
          </div>

          <div className="w-full sm:w-1/2">
            <p className="text-lg font-semibold text-black mb-2">Let's work together</p>
            <p className="text-sm text-gray-500 mb-3">Designed & built with care.</p>

            <div className="flex items-center gap-6">
              <a href="mailto:567krishkumar@gmail.com" className="text-sm text-gray-500 hover:text-black transition-colors duration-200">567krishkumar@gmail.com</a>

              <a href="https://github.com/krishkumarhere" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-black transition-colors duration-200">GitHub</a>

              <a href="https://www.linkedin.com/in/krishkr16" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-black transition-colors duration-200">LinkedIn</a>

              <a href="https://leetcode.com/u/krishhhhhere/" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-black transition-colors duration-200">LeetCode</a>
            </div>
          </div>

          <p className="text-xs text-gray-400">© {year} Krish Kumar. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}