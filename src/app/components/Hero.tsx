import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-white">
      <div className="max-w-7xl w-full">
        <div className="grid grid-cols-12 gap-6">
          {/* Main Title - Large Bento Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="col-span-12 lg:col-span-8 bg-black text-white p-12 lg:p-16 rounded-3xl min-h-[500px] flex flex-col justify-between"
          >
            <div>
              <div className="text-sm uppercase tracking-wider text-gray-400 mb-8">
                Context Sharing Platform
              </div>
              <h1 className="text-6xl lg:text-8xl font-bold mb-8 leading-none">
                1 Memory
              </h1>
              <p className="text-xl lg:text-2xl text-gray-300 max-w-2xl leading-relaxed">
                Your AI remembers you. Everywhere, forever. A lifetime of
                context sharing across all AI tools.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button className="px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                Join Waitlist
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 border-2 border-white text-white rounded-full font-medium hover:bg-white hover:text-black transition-colors">
                Learn More
              </button>
            </div>
          </motion.div>

          {/* Stats Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="col-span-12 lg:col-span-4 bg-gray-100 p-8 rounded-3xl min-h-[240px] flex flex-col justify-between"
          >
            <div className="text-sm uppercase tracking-wider text-gray-500 mb-4">
              Memory Capacity
            </div>
            <div className="text-6xl font-bold text-black mb-2">50-70</div>
            <div className="text-lg text-gray-600">Years of AI context storage</div>
          </motion.div>

          {/* Feature 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="col-span-12 sm:col-span-6 lg:col-span-4 border-2 border-black p-8 rounded-3xl min-h-[260px]"
          >
            <div className="w-12 h-12 bg-black rounded-full mb-6"></div>
            <h3 className="text-2xl font-bold text-black mb-3">
              Physical Storage
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Your data lives on a portable hard disk. Complete ownership,
              complete control.
            </p>
          </motion.div>

          {/* Feature 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="col-span-12 sm:col-span-6 lg:col-span-4 border-2 border-black p-8 rounded-3xl min-h-[260px]"
          >
            <div className="w-12 h-12 bg-black rounded-full mb-6"></div>
            <h3 className="text-2xl font-bold text-black mb-3">
              Universal Access
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Plug into any device. All AI tools instantly recognize you and
              your context.
            </p>
          </motion.div>

          {/* Feature 3 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="col-span-12 sm:col-span-6 lg:col-span-4 bg-black text-white p-8 rounded-3xl min-h-[260px]"
          >
            <div className="w-12 h-12 bg-white rounded-full mb-6"></div>
            <h3 className="text-2xl font-bold mb-3">Brain-Inspired</h3>
            <p className="text-gray-300 leading-relaxed">
              Built on neuroscience principles. Mimics how your brain stores
              memories.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
