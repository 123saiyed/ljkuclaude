"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { programs } from "@/lib/data/university";

export default function Programs() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section className="section-padding bg-[#050810] relative overflow-hidden" id="programs">
      {/* Background pattern */}
      <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-4">
            Academic Programs
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Find Your{" "}
            <span className="gradient-text">Perfect Program</span>
          </h2>
          <p className="text-[#64748b] text-lg max-w-2xl mx-auto">
            70+ programs across Engineering, Business, Health Sciences, Design, and more — tailored for tomorrow&apos;s leaders.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, i) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative"
            >
              <div
                className="relative h-full glass rounded-2xl p-6 border border-[#1a2744] hover:border-opacity-60 transition-all duration-300 cursor-pointer overflow-hidden"
                onClick={() =>
                  setActiveCategory(
                    activeCategory === program.id ? null : program.id
                  )
                }
              >
                {/* Gradient glow on hover */}
                <div
                  className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${program.color} via-transparent`}
                  style={{ opacity: 0.05 }}
                />
                <div className="absolute inset-0 rounded-2xl group-hover:opacity-100 opacity-0 transition-opacity">
                  <div className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-[0.04] rounded-2xl`} />
                </div>

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${program.color} flex items-center justify-center text-2xl mb-4 shadow-lg`}>
                  {program.icon}
                </div>

                {/* Category title */}
                <h3 className="text-white font-bold text-lg mb-2 group-hover:text-blue-300 transition-colors">
                  {program.category}
                </h3>

                {/* Program count */}
                <p className="text-[#64748b] text-sm mb-4">
                  {program.programs.length} programs available
                </p>

                {/* Expand/collapse programs */}
                <AnimatePresence>
                  {activeCategory === program.id && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden space-y-1 mb-4"
                    >
                      {program.programs.map((p) => (
                        <li
                          key={p}
                          className="flex items-center gap-2 text-sm text-[#94a3b8] py-0.5"
                        >
                          <span className="w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
                          {p}
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-[#1a2744]">
                  <button className="text-sm text-blue-400 font-medium hover:text-blue-300 transition-colors">
                    {activeCategory === program.id ? "Show less" : "View all"}
                  </button>
                  <Link
                    href={`/programs/${program.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-sm text-[#64748b] hover:text-white transition-colors"
                  >
                    Explore <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:from-blue-500 hover:to-violet-500 transition-all duration-300"
          >
            View All Programs
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
