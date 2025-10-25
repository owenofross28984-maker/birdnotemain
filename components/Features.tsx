"use client";

import { motion } from "framer-motion";
import { 
  Zap, 
  Lock, 
  Cloud, 
  Sparkles, 
  Search, 
  Keyboard,
  FileText,
  Globe,
  Tag
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast Capture",
    description: "Press Alt+Q anywhere to capture selected text instantly. No context switching, no interruptions.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Keyboard,
    title: "Global Hotkeys",
    description: "System-wide keyboard shortcuts work in any app. Capture from browsers, editors, PDFs, anywhere.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description: "All notes stored locally on your machine. No cloud sync means complete privacy and control.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Search,
    title: "Powerful Search",
    description: "Full-text search across all your notes. Find anything in milliseconds with intelligent ranking.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Tag,
    title: "Smart Auto-Tagging",
    description: "AI-powered tagging automatically categorizes your notes. Search and organize effortlessly.",
    color: "from-indigo-500 to-blue-500",
  },
  {
    icon: FileText,
    title: "Markdown Support",
    description: "Write in plain text or Markdown. Code blocks, formatting, and syntax highlighting included.",
    color: "from-red-500 to-orange-500",
  },
  {
    icon: Globe,
    title: "Source Tracking",
    description: "Automatically captures source app and URL. Never lose context of where ideas came from.",
    color: "from-teal-500 to-green-500",
  },
  {
    icon: Cloud,
    title: "Append to Notes",
    description: "Build living documents by appending new captures to existing notes with timestamps.",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: Sparkles,
    title: "Minimal & Beautiful",
    description: "Dark mode interface that stays out of your way. Customizable transparency and always-on-top.",
    color: "from-pink-500 to-rose-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function Features() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Everything you need</span>
            <br />
            <span className="text-white">Nothing you don&apos;t</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            BirdNote is designed for one thing: capturing your thoughts faster than you can forget them.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass-effect rounded-2xl p-8 group cursor-pointer hover:border-white/20 transition-all"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} p-3 mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-full h-full text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:gradient-text transition-all">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 text-center"
        >
          <p className="text-gray-400 text-lg mb-6">
            Ready to never lose a thought again?
          </p>
          <motion.a
            href="#hero"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-blue-500/50 transition-all"
          >
            Join the Waitlist
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
