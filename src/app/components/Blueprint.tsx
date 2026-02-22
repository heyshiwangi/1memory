import { motion } from "motion/react";

export function Blueprint() {
  return (
    <section className="bg-[#F9F9F9] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-medium mb-4">
            The Biological Blueprint
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl">
            1Memory mirrors how your brain actually works—not how computers think it should work.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative bg-white border border-gray-200 p-8 md:p-16"
        >
          <div className="relative w-full">
            <img
              src="/assets/brain-blueprint.jpg"
              alt="Anatomical Brain Blueprint"
              className="w-full h-auto opacity-90"
            />

            {/* Hippocampus - Memory Consolidator */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute"
              style={{ left: "25%", top: "45%" }}
            >
              <div className="relative bg-white border border-black p-4 min-w-[200px] shadow-sm">
                <div className="text-xs uppercase tracking-wider mb-1 text-gray-500">
                  Hippocampus
                </div>
                <div className="text-sm font-medium">
                  Memory Consolidator Daemon
                </div>
                <svg
                  className="absolute pointer-events-none"
                  style={{ left: "100%", top: "50%", width: "60px", height: "2px" }}
                >
                  <line x1="0" y1="1" x2="60" y2="1" stroke="black" strokeWidth="0.5" />
                </svg>
              </div>
            </motion.div>

            {/* Neocortex - Vector Store */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute"
              style={{ left: "75%", top: "25%" }}
            >
              <div className="relative bg-white border border-black p-4 min-w-[200px] shadow-sm">
                <div className="text-xs uppercase tracking-wider mb-1 text-gray-500">
                  Neocortex
                </div>
                <div className="text-sm font-medium">Local Vector Store</div>
                <svg
                  className="absolute pointer-events-none"
                  style={{ right: "100%", top: "50%", width: "60px", height: "2px" }}
                >
                  <line x1="0" y1="1" x2="60" y2="1" stroke="black" strokeWidth="0.5" />
                </svg>
              </div>
            </motion.div>

            {/* Prefrontal Cortex - Context Injection */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute"
              style={{ left: "75%", top: "55%" }}
            >
              <div className="relative bg-white border border-black p-4 min-w-[200px] shadow-sm">
                <div className="text-xs uppercase tracking-wider mb-1 text-gray-500">
                  Prefrontal Cortex
                </div>
                <div className="text-sm font-medium">
                  On-Demand Context Injection
                </div>
                <svg
                  className="absolute pointer-events-none"
                  style={{ right: "100%", top: "50%", width: "60px", height: "2px" }}
                >
                  <line x1="0" y1="1" x2="60" y2="1" stroke="black" strokeWidth="0.5" />
                </svg>
              </div>
            </motion.div>

            {/* Amygdala - Salience Tagging */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="absolute"
              style={{ left: "25%", top: "75%" }}
            >
              <div className="relative bg-white border border-black p-4 min-w-[200px] shadow-sm">
                <div className="text-xs uppercase tracking-wider mb-1 text-gray-500">
                  Amygdala
                </div>
                <div className="text-sm font-medium">Salience Tagging Layer</div>
                <svg
                  className="absolute pointer-events-none"
                  style={{ left: "100%", top: "50%", width: "60px", height: "2px" }}
                >
                  <line x1="0" y1="1" x2="60" y2="1" stroke="black" strokeWidth="0.5" />
                </svg>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid md:grid-cols-3 gap-px bg-gray-200 mt-px"
        >
          <div className="bg-white p-8 text-center">
            <div className="text-4xl font-medium mb-2">10,000+</div>
            <div className="text-gray-600">Memories per day</div>
          </div>
          <div className="bg-white p-8 text-center">
            <div className="text-4xl font-medium mb-2">99.9%</div>
            <div className="text-gray-600">Privacy-preserved</div>
          </div>
          <div className="bg-white p-8 text-center">
            <div className="text-4xl font-medium mb-2">&lt; 50ms</div>
            <div className="text-gray-600">Context retrieval</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}