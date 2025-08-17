import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {plans} from "../data/pricing";

const Pricing = () => {
  const [billing, setBilling] = useState("monthly"); 

  return (
    <section className="relative py-24 px-6 sm:px-12 bg-gradient-to-b from-[#0a0a0f] via-[#0d0d1a] to-[#120a1f] text-white overflow-hidden">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Pricing Plans
        </motion.h2>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
          Choose the perfect plan for your needs. Upgrade anytime as your team grows.
        </p>

        {/* Billing Toggle */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <span
            className={`cursor-pointer px-4 py-2 rounded-lg text-sm font-medium transition ${
              billing === "monthly"
                ? "bg-gradient-to-r from-pink-500 to-purple-500"
                : "text-gray-400 hover:text-white"
            }`}
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </span>
          <span
            className={`cursor-pointer px-4 py-2 rounded-lg text-sm font-medium transition ${
              billing === "yearly"
                ? "bg-gradient-to-r from-pink-500 to-purple-500"
                : "text-gray-400 hover:text-white"
            }`}
            onClick={() => setBilling("yearly")}
          >
            Yearly <span className="text-green-400">(Save 20%)</span>
          </span>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            className={`p-8 rounded-2xl border backdrop-blur-lg transition shadow-lg relative ${
              plan.highlighted
                ? "bg-gradient-to-b from-purple-700/40 to-indigo-700/20 border-purple-500/50 shadow-[0_0_40px_rgba(168,85,247,0.4)] scale-105"
                : "bg-white/5 border-white/10"
            }`}
            whileHover={{ scale: plan.highlighted ? 1.08 : 1.05 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            {plan.highlighted && (
              <motion.span
                className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-pink-500 to-purple-500 text-xs font-bold uppercase px-3 py-1 rounded-full shadow-lg"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Most Popular
              </motion.span>
            )}

            <h3 className="text-2xl font-semibold mb-4">{plan.name}</h3>

            {/* Animate price change */}
            <AnimatePresence mode="wait">
              <motion.p
                key={billing}
                className="text-4xl font-bold mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {plan[billing] === "Custom" ? "Custom" : `$${plan[billing]}`}
              </motion.p>
            </AnimatePresence>

            <p className="text-gray-400 mb-6">{plan.description}</p>
            <ul className="space-y-3 text-sm text-gray-300 mb-8">
              {plan.features.map((feature, i) => (
                <motion.li
                  key={i}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  ✅ {feature}
                </motion.li>
              ))}
            </ul>

            <motion.button
              className={`w-full py-3 rounded-xl font-semibold transition ${
                plan.highlighted
                  ? "bg-gradient-to-r from-pink-500 to-purple-500 hover:opacity-90"
                  : "bg-white/10 hover:bg-white/20"
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {plan.highlighted ? "Get Started" : "Choose Plan"}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
