"use client";

import { Suspense } from "react";
import type { Variants } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, ChevronDown } from "lucide-react";
import { universityData } from "@/lib/data/university";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050810]">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#050810] via-[#050810]/70 to-transparent" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#050810] via-transparent to-[#050810]/30" />

      {/* Grid pattern */}
      <div className="absolute inset-0 z-[1] grid-pattern opacity-30" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-500/30 text-blue-400 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              Admissions Open {new Date().getFullYear()}–{new Date().getFullYear() + 1}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6"
          >
            <span className="text-white">Shape the</span>
            <br />
            <span className="gradient-text">Future.</span>
            <br />
            <span className="text-white">Lead the World.</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-[#94a3b8] leading-relaxed mb-8 max-w-xl"
          >
            {universityData.subTagline} Join 40,000+ students at Ahmedabad&apos;s premier research-driven university.
          </motion.p>

          {/* Stats row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-6 mb-10"
          >
            {[
              { value: "40K+", label: "Students" },
              { value: "70+", label: "Programs" },
              { value: "300+", label: "Recruiters" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-2">
                <span className="text-2xl font-black gradient-text-blue font-mono">{s.value}</span>
                <span className="text-sm text-[#64748b]">{s.label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <Link
              href="/admissions"
              className="group flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:from-blue-500 hover:to-violet-500 transition-all duration-300"
            >
              Apply for Admission
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/programs"
              className="group flex items-center gap-2 px-7 py-3.5 glass border border-[#1a2744] hover:border-blue-500/50 text-white font-semibold rounded-xl transition-all duration-300"
            >
              <Play size={16} className="text-blue-400" />
              Explore Programs
            </Link>
          </motion.div>

          {/* Accreditation badges */}
          <motion.div variants={itemVariants} className="mt-12 flex flex-wrap items-center gap-4">
            <span className="text-xs text-[#475569] uppercase tracking-widest">Accredited by</span>
            {["NAAC A+", "UGC", "AICTE", "NIRF Ranked"].map((badge) => (
              <span
                key={badge}
                className="px-3 py-1 text-xs font-semibold text-[#94a3b8] bg-[#0d1526] border border-[#1a2744] rounded-full"
              >
                {badge}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-[#475569] uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={20} className="text-[#475569]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
