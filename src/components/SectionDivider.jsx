import React from "react";
import { motion } from "framer-motion";

const SectionDivider = () => {
  return (
    <div className="relative w-full h-20 flex items-center justify-center bg-[#0a0a0f] overflow-hidden">
      {/* Glowing animated gradient line */}
      <motion.div
        className="w-3/4 h-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full shadow-[0_0_20px_rgba(147,51,234,0.6)]"
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
      />

      {/* Floating particles for motion */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-purple-400/80 blur-[1px]"
          initial={{ x: -100, opacity: 0 }}
          animate={{
            x: [ -100, 400 ],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ top: `${20 + i * 10}px` }}
        />
      ))}
    </div>
  );
};

export default SectionDivider;
