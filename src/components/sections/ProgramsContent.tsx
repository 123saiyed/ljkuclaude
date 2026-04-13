"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowRight, Clock, GraduationCap } from "lucide-react";
import { programs } from "@/lib/data/university";

const allPrograms = [
  // Engineering
  { name: "B.E. Computer Engineering", category: "Engineering", level: "UG", duration: "4 Years", icon: "💻" },
  { name: "B.E. AI & Machine Learning", category: "Engineering", level: "UG", duration: "4 Years", icon: "🤖" },
  { name: "B.E. Robotics & Automation", category: "Engineering", level: "UG", duration: "4 Years", icon: "⚙️" },
  { name: "B.E. Civil Engineering", category: "Engineering", level: "UG", duration: "4 Years", icon: "🏗️" },
  { name: "B.E. Mechanical Engineering", category: "Engineering", level: "UG", duration: "4 Years", icon: "🔧" },
  { name: "B.E. Electrical Engineering", category: "Engineering", level: "UG", duration: "4 Years", icon: "⚡" },
  { name: "M.E. Computer Engineering", category: "Engineering", level: "PG", duration: "2 Years", icon: "🖥️" },
  { name: "BCA + MCA (Integrated)", category: "Engineering", level: "Integrated", duration: "5 Years", icon: "🔗" },
  // Business
  { name: "BBA", category: "Business", level: "UG", duration: "3 Years", icon: "📊" },
  { name: "MBA", category: "Business", level: "PG", duration: "2 Years", icon: "🎯" },
  { name: "iMBA (Entrepreneurship)", category: "Business", level: "PG", duration: "2 Years", icon: "🚀" },
  { name: "BBA + LLB (Integrated)", category: "Business", level: "Integrated", duration: "5 Years", icon: "⚖️" },
  { name: "B.Com", category: "Business", level: "UG", duration: "3 Years", icon: "💰" },
  // Health
  { name: "B.Pharm", category: "Health Sciences", level: "UG", duration: "4 Years", icon: "💊" },
  { name: "M.Pharm", category: "Health Sciences", level: "PG", duration: "2 Years", icon: "🔬" },
  { name: "BPT (Physiotherapy)", category: "Health Sciences", level: "UG", duration: "4 Years", icon: "🏥" },
  { name: "MPT (Physiotherapy)", category: "Health Sciences", level: "PG", duration: "2 Years", icon: "💪" },
  { name: "B.Sc Nursing", category: "Health Sciences", level: "UG", duration: "4 Years", icon: "🩺" },
  // Design
  { name: "B.Arch", category: "Design", level: "UG", duration: "5 Years", icon: "🏛️" },
  { name: "B.Des", category: "Design", level: "UG", duration: "4 Years", icon: "🎨" },
  { name: "M.Des", category: "Design", level: "PG", duration: "2 Years", icon: "✏️" },
  // PhD
  { name: "Ph.D. All Disciplines", category: "Research", level: "PhD", duration: "3–5 Years", icon: "🎓" },
];

const levels = ["All", "UG", "PG", "Integrated", "PhD"];
const categories = ["All", "Engineering", "Business", "Health Sciences", "Design", "Research"];

export default function ProgramsContent() {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("All");
  const [category, setCategory] = useState("All");

  const filtered = allPrograms.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchLevel = level === "All" || p.level === level;
    const matchCategory = category === "All" || p.category === category;
    return matchSearch && matchLevel && matchCategory;
  });

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 bg-[#050810] relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-6">
              Academic Programs
            </span>
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-6">
              Explore <span className="gradient-text">70+ Programs</span>
            </h1>
            <p className="text-[#94a3b8] text-xl max-w-2xl mx-auto">
              From engineering to health sciences, find a program that shapes your career and ignites your passion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-[#0a0f1e] border-y border-[#1a2744] sticky top-[70px] z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#475569]" />
              <input
                type="text"
                placeholder="Search programs..."
                className="w-full bg-[#050810] border border-[#1a2744] rounded-xl pl-11 pr-4 py-3 text-white placeholder-[#475569] focus:outline-none focus:border-blue-500/60 text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            {/* Level filter */}
            <div className="flex gap-2 flex-wrap">
              {levels.map((l) => (
                <button
                  key={l}
                  onClick={() => setLevel(l)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${level === l ? "bg-blue-600 text-white" : "glass border border-[#1a2744] text-[#94a3b8] hover:text-white"}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 flex-wrap mt-3">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${category === c ? "bg-violet-600 text-white" : "border border-[#1a2744] text-[#64748b] hover:text-white"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 bg-[#050810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#64748b] text-sm mb-8">{filtered.length} programs found</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((program, i) => (
              <motion.div
                key={program.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="group glass rounded-2xl p-5 border border-[#1a2744] hover:border-blue-500/30 transition-all duration-300"
              >
                <div className="text-3xl mb-3">{program.icon}</div>
                <h3 className="text-white font-semibold text-sm mb-3 leading-snug group-hover:text-blue-300 transition-colors">
                  {program.name}
                </h3>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5 text-xs text-[#64748b]">
                      <GraduationCap size={11} />
                      <span>{program.level}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-[#64748b]">
                      <Clock size={11} />
                      <span>{program.duration}</span>
                    </div>
                  </div>
                  <Link
                    href="/admissions"
                    className="flex items-center gap-1 text-xs text-blue-400 font-medium hover:text-blue-300 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Apply <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-[#64748b] text-lg">No programs found. Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
