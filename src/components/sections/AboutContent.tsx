"use client";

import { motion } from "framer-motion";
import { Award, Target, Eye, Lightbulb, Globe, Users } from "lucide-react";
import { accreditations } from "@/lib/data/university";

const timeline = [
  { year: "1982", event: "LJ Group of Institutes founded in Ahmedabad" },
  { year: "2000", event: "Expansion to Health Sciences and Pharmacy programs" },
  { year: "2010", event: "LJ Innovation Village and Incubation Center launched" },
  { year: "2015", event: "University status granted; NAAC accreditation received" },
  { year: "2018", event: "LJ Japan Centre established for international collaboration" },
  { year: "2022", event: "NAAC A+ accreditation; 40,000+ students enrolled" },
  { year: "2024", event: "AI/ML and Robotics programs launched; NIRF ranking secured" },
];

const leadership = [
  { name: "Prof. Manish Gaharwar", role: "Director, Career Development Services", department: "LJU Placement Cell" },
  { name: "University Management", role: "Chancellor & Administration", department: "LJK University" },
];

export default function AboutContent() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 bg-[#050810] relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-6">
              Est. 1982 · Ahmedabad, Gujarat
            </span>
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-6">
              About <span className="gradient-text">LJ University</span>
            </h1>
            <p className="text-[#94a3b8] text-xl leading-relaxed">
              Lok Jagruti Kendra University is Ahmedabad&apos;s premier research-driven institution, committed to igniting intellectual curiosity and building tomorrow&apos;s leaders.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-[#0a0f1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Eye, title: "Vision", color: "text-blue-400 bg-blue-500/10", content: "To be a research-driven teaching university that ignites intellectual curiosity, nurtures ideas, and harnesses futuristic technologies — preparing leaders who transform society." },
              { icon: Target, title: "Mission", color: "text-violet-400 bg-violet-500/10", content: "To establish institutions where new ideas germinate, grow and flourish. To create an ecosystem where leaders, innovators, and change-makers emerge ready to serve humanity." },
              { icon: Lightbulb, title: "Values", color: "text-amber-400 bg-amber-500/10", content: "Innovation · Integrity · Excellence · Inclusivity · Research · Industry Partnership · Global Outlook · Student-First" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-8 border border-[#1a2744]"
              >
                <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-6`}>
                  <item.icon size={22} />
                </div>
                <h3 className="text-white font-bold text-xl mb-4">{item.title}</h3>
                <p className="text-[#94a3b8] leading-relaxed text-sm">{item.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#050810]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-4xl font-black text-white mb-12 text-center">
            Our <span className="gradient-text">Journey</span>
          </motion.h2>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/60 via-violet-500/40 to-transparent" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-8 pl-8"
                >
                  <div className="relative -left-8 flex-shrink-0">
                    <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-[#050810] shadow-lg shadow-blue-500/40" />
                  </div>
                  <div className="glass rounded-xl p-4 border border-[#1a2744] flex-1 -ml-4 hover:border-blue-500/30 transition-all">
                    <span className="text-blue-400 font-bold font-mono text-sm">{item.year}</span>
                    <p className="text-[#94a3b8] text-sm mt-1">{item.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-20 bg-[#0a0f1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-4xl font-black text-white mb-12 text-center">
            Accreditations & <span className="gradient-text">Recognition</span>
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {accreditations.map((acc, i) => (
              <motion.div
                key={acc.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-8 border border-[#1a2744] text-center hover:border-amber-500/30 transition-all"
              >
                <div className="text-amber-400 font-black text-4xl mb-3">{acc.badge}</div>
                <div className="text-white font-bold mb-1">{acc.name}</div>
                <div className="text-[#64748b] text-xs">{acc.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
