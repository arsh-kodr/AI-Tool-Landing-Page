import React from "react";
import { motion } from "framer-motion";
import bgImage from "../assets/bg.webp";

const Hero = () => {
  return (
    <section
      className="relative h-screen flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/80"></div>

      <div className="absolute w-[500px] h-[500px] rounded-full bg-indigo-600/40 blur-[150px] top-1/3 left-1/2 -translate-x-1/2 z-10"></div>
      <div className="absolute w-[300px] h-[300px] rounded-full bg-pink-400 blur-[150px] top-20 left-80 -translate-x-1/2 z-10"></div>
      
      <div className="relative z-10 max-w-4xl px-6">
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold leading-tight mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Unleash the Power of <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            NovaAI
          </span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-300 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
        >
          An intelligent AI assistant designed to boost productivity, spark
          creativity, and transform the way you work.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center bg-white/10 backdrop-blur-md p-4 rounded-2xl max-w-md mx-auto shadow-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition font-semibold shadow-md"
          >
            Get Started
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-lg border border-gray-400 hover:bg-white/10 transition font-semibold"
          >
            Learn More
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
