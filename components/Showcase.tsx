"use client";

import { motion } from "framer-motion";
import { Code, Laptop, Zap } from "lucide-react";

export default function Showcase() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Built for <span className="gradient-text">Speed</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Every millisecond matters when inspiration strikes. BirdNote is engineered for instant capture.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Native Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-effect rounded-2xl p-8 text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Native Speed</h3>
            <p className="text-gray-400 mb-4">
              Built with Tauri + Rust for blazing fast performance
            </p>
            <div className="text-4xl font-bold gradient-text">5ms</div>
            <p className="text-sm text-gray-500">average capture time</p>
          </motion.div>

          {/* Lightweight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-effect rounded-2xl p-8 text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Laptop className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Lightweight</h3>
            <p className="text-gray-400 mb-4">
              Minimal memory footprint, runs silently in the background
            </p>
            <div className="text-4xl font-bold gradient-text">&lt;50MB</div>
            <p className="text-sm text-gray-500">RAM usage</p>
          </motion.div>

          {/* Smart Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-effect rounded-2xl p-8 text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <Code className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Smart Detection</h3>
            <p className="text-gray-400 mb-4">
              Automatically detects code, URLs, and formats appropriately
            </p>
            <div className="text-4xl font-bold gradient-text">AI</div>
            <p className="text-sm text-gray-500">powered tagging</p>
          </motion.div>
        </div>

        {/* Demo video placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20"
        >
          <div className="glass-effect rounded-3xl p-4 overflow-hidden">
            <div className="relative aspect-video bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl flex items-center justify-center group cursor-pointer">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/20 transition-colors"
              >
                <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-1" />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <p className="absolute bottom-6 text-white text-lg font-semibold">
                Watch BirdNote in action
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
