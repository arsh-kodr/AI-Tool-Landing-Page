import React from "react";
import { motion } from "framer-motion";
import { Brain, Zap, Shield, Code } from "lucide-react";

const features = [
  {
    icon: <Brain className="w-8 h-8 text-indigo-400" />,
    title: "AI-Powered Insights",
    description: "Leverage advanced machine learning to turn raw data into actionable strategies."
  },
  {
    icon: <Zap className="w-8 h-8 text-purple-400" />,
    title: "Lightning Fast",
    description: "Experience blazing fast performance optimized for efficiency and scale."
  },
  {
    icon: <Shield className="w-8 h-8 text-pink-400" />,
    title: "Secure & Reliable",
    description: "Enterprise-grade encryption ensures your data is always protected."
  },
  {
    icon: <Code className="w-8 h-8 text-cyan-400" />,
    title: "Developer Friendly",
    description: "Easily integrate with your existing workflow using our clean APIs."
  },
];

const Features = () => {
  return (
    <section className="relative py-20 px-6 sm:px-12 bg-gradient-to-b from-[#0a0a0f] via-[#0d0d1a] to-[#120a1f] text-white">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
          Powerful Features
        </h2>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
          Unlock the full potential of AI with tools built for speed, scale, and security.
        </p>
      </div>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-lg hover:shadow-[0_0_30px_rgba(147,51,234,0.3)] transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center justify-center mb-4">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
