"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { universityData } from "@/lib/data/university";

export default function CTA() {
  return (
    <section className="section-padding bg-[#050810] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative glass rounded-3xl p-12 sm:p-16 border border-[#1a2744] text-center overflow-hidden"
        >
          {/* Gradient orbs */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Top glow line */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />

          <div className="relative z-10">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 mb-6">
              Admissions {new Date().getFullYear()}–{new Date().getFullYear() + 1} Open
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6">
              Your Journey <br />
              <span className="gradient-text">Starts Here</span>
            </h2>

            <p className="text-[#94a3b8] text-lg max-w-xl mx-auto mb-10">
              Join 40,000+ students who chose LJ University to build their future. Apply today and take the first step toward excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/admissions"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold rounded-xl shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:from-blue-500 hover:to-violet-500 transition-all duration-300 text-lg"
              >
                Apply for Admission
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href={`tel:${universityData.phone}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 glass border border-[#1a2744] hover:border-blue-500/40 text-white font-semibold rounded-xl transition-all duration-300 text-lg"
              >
                <Phone size={18} className="text-blue-400" />
                {universityData.phone}
              </a>
            </div>

            <p className="text-[#475569] text-sm mt-6">
              Free counseling · No application fee · Instant response
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
