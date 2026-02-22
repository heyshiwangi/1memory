import { motion } from "motion/react";
import { Brain } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-8 h-8 flex items-center justify-center">
              <Brain className="w-6 h-6 text-black" strokeWidth={2} />
            </div>
            <span className="text-2xl font-medium tracking-tight text-black">
              1Memory
            </span>
          </motion.div>

          {/* Join Waitlist Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-black text-white px-6 py-2.5 font-medium hover:bg-gray-800 transition-colors flex items-center gap-2"
          >
            Join Waitlist
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}