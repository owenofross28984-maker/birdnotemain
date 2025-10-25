"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap, Download } from "lucide-react";
import WaitlistForm from "./WaitlistForm";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(166, 206, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(166, 206, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 glass-effect rounded-full"
        >
          <Sparkles className="w-4 h-4 text-yellow-400" />
          <span className="text-sm font-medium text-gray-300">
            Join the early access waitlist
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
        >
          <span className="block mb-2">Capture Your</span>
          <span className="gradient-text block">Thoughts Instantly</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          The lightning-fast note capture app that lives in your system tray.
          Never lose a thought again with global hotkeys and instant sync.
        </motion.p>

        {/* Feature highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-6 mb-16"
        >
          <div className="flex items-center gap-2 px-4 py-3 glass-effect rounded-xl">
            <Zap className="w-5 h-5 text-yellow-400" />
            <span className="text-sm font-medium">Alt+Q to Capture</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-3 glass-effect rounded-xl">
            <Download className="w-5 h-5 text-green-400" />
            <span className="text-sm font-medium">Auto-saves locally</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-3 glass-effect rounded-xl">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <span className="text-sm font-medium">Smart tagging</span>
          </div>
        </motion.div>

        {/* Waitlist form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <WaitlistForm />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 flex justify-center gap-12 text-sm text-gray-500"
        >
          <div>
            <div className="text-2xl font-bold gradient-text">10k+</div>
            <div>Notes captured</div>
          </div>
          <div>
            <div className="text-2xl font-bold gradient-text">5ms</div>
            <div>Average capture time</div>
          </div>
          <div>
            <div className="text-2xl font-bold gradient-text">100%</div>
            <div>Privacy focused</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
