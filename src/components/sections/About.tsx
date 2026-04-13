"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Globe, BookOpen } from "lucide-react";
import { accreditations } from "@/lib/data/university";

const pillars = [
  {
    icon: Award,
    title: "NAAC A+ Accredited",
    description: "Recognized for academic excellence and research output.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: Users,
    title: "Industry-First Curriculum",
    description: "Curriculum co-designed with 300+ hiring companies.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Globe,
    title: "Global Exposure",
    description: "International exchange programs, including the LJ Japan Centre.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    icon: BookOpen,
    title: "Research Ecosystem",
    description: "Innovation Village, incubators, and lab-to-market programs.",
    color: "text-teal-400",
    bg: "bg-teal-500/10",
  },
];

export default function About() {
  return (
    <section className="section-padding bg-[#0a0f1e] relative overflow-hidden" id="about">
      {/* Glow orbs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-6">
              About LJ University
            </span>

            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">
              Building Tomorrow&apos;s <br />
              <span className="gradient-text">Innovators</span> Since 1982
            </h2>

            <p className="text-[#94a3b8] text-lg leading-relaxed mb-6">
              Lok Jagruti Kendra University (LJU) is Ahmedabad&apos;s premier research-driven institution, offering world-class education to 40,000+ students across engineering, business, health sciences, design, and more.
            </p>

            <p className="text-[#64748b] leading-relaxed mb-8">
              Our vision: to establish institutions where new ideas germinate, grow, and flourish — where leaders and innovators emerge ready to shape the world. With NAAC A+ accreditation, 300+ industry recruiters, and an innovation-first campus, LJU is where futures are built.
            </p>

            {/* Vision / Mission */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="glass rounded-xl p-4 border border-[#1a2744]">
                <div className="text-blue-400 font-semibold text-sm mb-2">Our Vision</div>
                <p className="text-[#94a3b8] text-sm leading-relaxed">
                  Igniting intellectual curiosity, nurturing ideas, and harnessing futuristic technologies.
                </p>
              </div>
              <div className="glass rounded-xl p-4 border border-[#1a2744]">
                <div className="text-violet-400 font-semibold text-sm mb-2">Our Mission</div>
                <p className="text-[#94a3b8] text-sm leading-relaxed">
                  Build institutions where leaders and innovators shall emerge.
                </p>
              </div>
            </div>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-blue-400 font-semibold hover:text-blue-300 transition-colors"
            >
              Learn Our Story
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Right — pillars grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 * i }}
                className="group glass rounded-2xl p-6 border border-[#1a2744] hover:border-blue-500/30 transition-all duration-300"
              >
                <div className={`w-10 h-10 rounded-xl ${pillar.bg} flex items-center justify-center mb-4`}>
                  <pillar.icon size={20} className={pillar.color} />
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{pillar.title}</h3>
                <p className="text-[#64748b] text-xs leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}

            {/* Accreditation badges */}
            <div className="sm:col-span-2 glass rounded-2xl p-6 border border-[#1a2744]">
              <div className="text-[#64748b] text-xs uppercase tracking-widest mb-3">Accreditations & Rankings</div>
              <div className="flex flex-wrap gap-3">
                {accreditations.map((acc) => (
                  <div
                    key={acc.name}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#050810] border border-[#1a2744]"
                  >
                    <span className="text-amber-400 font-bold text-sm">{acc.name}</span>
                    <span className="text-[#475569] text-xs">{acc.badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
