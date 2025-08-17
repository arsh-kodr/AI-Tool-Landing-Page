import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {testimonials} from "../data/testimonials"


const Testimonials = () => {
  const [index, setIndex] = useState(0);


  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative py-24 px-6 sm:px-12 bg-gradient-to-b from-[#0a0a0f] via-[#0b0b15] to-[#0a0a0f] text-white">
      <div className="max-w-5xl mx-auto text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
          What Our Users Say
        </h2>
        <p className="mt-4 text-gray-400">
          Real stories from people who use NovaAI daily.
        </p>
      </div>

      <div className="relative max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
            className="p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md shadow-lg"
          >
            <div className="flex flex-col items-center gap-4">
              <img
                src={testimonials[index].avatar}
                alt={testimonials[index].name}
                className="w-20 h-20 rounded-full border-2 border-purple-400/50 shadow-md"
              />
              <p className="text-lg italic text-gray-300 max-w-xl">
                “{testimonials[index].quote}”
              </p>
              <div className="mt-4">
                <h4 className="font-semibold text-xl">
                  {testimonials[index].name}
                </h4>
                <p className="text-sm text-gray-400">
                  {testimonials[index].role}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={prev}
          className="absolute -left-12 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 transition"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={next}
          className="absolute -right-12 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 transition"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

       
        <div className="flex justify-center mt-8 gap-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition ${
                i === index ? "bg-purple-400 scale-125" : "bg-gray-500/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
