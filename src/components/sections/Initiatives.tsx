"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { initiatives } from "@/lib/data/university";

export default function Initiatives() {
  return (
    <section className="section-padding bg-[#050810] relative overflow-hidden" id="initiatives">
      {/* Background glow */}
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 mb-4">
            Innovation Ecosystem
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Beyond the <span className="gradient-text">Classroom</span>
          </h2>
          <p className="text-[#64748b] text-lg max-w-2xl mx-auto">
            9 specialized centers and initiatives that bridge education with real-world impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {initiatives.map((initiative, i) => (
            <motion.div
              key={initiative.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group glass rounded-2xl p-6 border border-[#1a2744] hover:border-violet-500/30 transition-all duration-300 relative overflow-hidden"
            >
              {/* Hover glow */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${initiative.color} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500`} />

              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${initiative.color} flex items-center justify-center text-2xl mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {initiative.icon}
              </div>

              <h3 className="text-white font-bold text-lg mb-2 group-hover:text-violet-300 transition-colors">
                {initiative.title}
              </h3>

              <p className="text-[#64748b] text-sm leading-relaxed mb-4">
                {initiative.description}
              </p>

              <div className="flex items-center gap-1 text-sm text-violet-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more <ArrowRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
