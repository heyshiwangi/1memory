import { motion } from "motion/react";
import { Play, Volume2, Maximize } from "lucide-react";

export function Demo() {
  return (
    <section className="bg-white text-black py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-medium mb-4">
            See It In Action
          </h2>
          <p className="text-xl text-gray-800 max-w-3xl mx-auto">
            Watch how 1Memory transforms fragmented information into a lifetime of accessible context.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Video Player */}
          <div className="relative aspect-video bg-gray-900 border border-white/10 overflow-hidden group cursor-pointer">
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
              {/* Grid Pattern */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)",
                  backgroundSize: "50px 50px",
                }}
              />

              {/* Play Button */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative z-10"
              >
                <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                  <Play className="w-10 h-10 text-black ml-1" fill="black" />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-800 mb-6">
            Want to see a personalized demo?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-black text-white font-medium hover:bg-gray-900 transition-colors"
          >
            Request a Demo Call
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}