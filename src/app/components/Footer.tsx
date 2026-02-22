export function Footer() {
  return (
    <footer className="py-12 px-6 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <div className="text-2xl font-bold text-black mb-2">1 Memory</div>
            <p className="text-sm text-gray-500">
              © 2026 All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm">
            <a href="#" className="text-gray-600 hover:text-black transition-colors">
              About
            </a>
            <a href="#" className="text-gray-600 hover:text-black transition-colors">
              Documentation
            </a>
            <a href="#" className="text-gray-600 hover:text-black transition-colors">
              Privacy
            </a>
            <a href="#" className="text-gray-600 hover:text-black transition-colors">
              Terms
            </a>
            <a href="#" className="text-gray-600 hover:text-black transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-xs text-gray-400 text-center">
            Inspired by 50-70 years of human memory. Built for a lifetime of AI
            context.
          </p>
        </div>
      </div>
    </footer>
  );
}
