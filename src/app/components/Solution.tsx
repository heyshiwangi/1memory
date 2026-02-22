import { motion } from "motion/react";

export function Solution() {
  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-6">
          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="col-span-12 lg:col-span-3"
          >
            <div className="sticky top-24">
              <div className="text-sm uppercase tracking-wider text-gray-400 mb-4">
                02 / Solution
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-black leading-tight">
                One Memory. All Tools.
              </h2>
            </div>
          </motion.div>

          {/* Solution Grid */}
          <div className="col-span-12 lg:col-span-9 grid grid-cols-1 gap-6">
            {/* Main Explanation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-black text-white p-12 rounded-3xl"
            >
              <div className="max-w-3xl">
                <h3 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
                  A physical hard disk that stores your entire AI context
                </h3>
                <p className="text-xl text-gray-300 leading-relaxed mb-8">
                  1 Memory is a portable storage device containing every
                  conversation, preference, and moment from all your AI
                  interactions. Plug it into any device, and every AI tool
                  instantly knows you.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-700">
                  <div>
                    <div className="text-4xl font-bold mb-2">∞</div>
                    <div className="text-sm text-gray-400">Lifetime storage</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-2">100%</div>
                    <div className="text-sm text-gray-400">Your data ownership</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="border-2 border-black p-8 rounded-3xl"
              >
                <div className="text-6xl font-bold mb-4">01</div>
                <h4 className="text-xl font-bold text-black mb-3">
                  Physical Ownership
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Your memory on a disk you can hold. No cloud dependencies.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="border-2 border-black p-8 rounded-3xl"
              >
                <div className="text-6xl font-bold mb-4">02</div>
                <h4 className="text-xl font-bold text-black mb-3">
                  Plug & Play
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Insert into any device. Instant context across all platforms.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-gray-100 p-8 rounded-3xl"
              >
                <div className="text-6xl font-bold mb-4">03</div>
                <h4 className="text-xl font-bold text-black mb-3">
                  Universal Recognition
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  ChatGPT, Claude, Gemini—all instantly know who you are.
                </p>
              </motion.div>
            </div>

            {/* Example */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-gray-50 p-12 rounded-3xl"
            >
              <div className="max-w-2xl">
                <div className="text-sm uppercase tracking-wider text-gray-400 mb-6">
                  Example
                </div>
                <div className="space-y-6">
                  <div>
                    <div className="font-bold text-black mb-2">ChatGPT →</div>
                    <p className="text-gray-600">"Hi, my name is Shiwnagi"</p>
                  </div>
                  <div className="w-12 h-0.5 bg-black"></div>
                  <div>
                    <div className="font-bold text-black mb-2">Claude →</div>
                    <p className="text-gray-600">"What's my name?"</p>
                  </div>
                  <div className="w-12 h-0.5 bg-black"></div>
                  <div>
                    <div className="font-bold text-black mb-2">Response →</div>
                    <p className="text-black text-xl font-medium">
                      "Your name is Shiwnagi"
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
