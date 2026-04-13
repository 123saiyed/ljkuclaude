"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, BookOpen, Clock, Users, Award } from "lucide-react";

const steps = [
  { number: "01", title: "Choose Your Program", description: "Browse 70+ programs and find the right fit for your career goals." },
  { number: "02", title: "Check Eligibility", description: "Verify academic and entrance exam requirements for your chosen program." },
  { number: "03", title: "Fill Application", description: "Complete the online application form with your academic details." },
  { number: "04", title: "Submit Documents", description: "Upload required documents: marksheets, ID proof, photographs." },
  { number: "05", title: "Counseling Session", description: "Our experts will guide you through program selection and fees." },
  { number: "06", title: "Confirm Admission", description: "Pay fees and confirm your seat. Welcome to LJ University!" },
];

const requirements = [
  { program: "B.E. / B.Tech", criteria: "10+2 with Physics, Chemistry, Maths | JEE/GUJCET", seats: 600 },
  { program: "BBA / B.Com", criteria: "10+2 in any stream | Merit-based", seats: 240 },
  { program: "BCA", criteria: "10+2 with Maths | Merit-based", seats: 120 },
  { program: "MBA", criteria: "Graduation in any discipline | CAT/MAT/CMAT/GMAT", seats: 180 },
  { program: "B.Pharm", criteria: "10+2 with PCB/PCM | GUJCET", seats: 100 },
  { program: "BPT", criteria: "10+2 with Biology | Merit-based", seats: 60 },
  { program: "B.Arch", criteria: "10+2 with Maths | NATA/JEE Paper 2", seats: 40 },
  { program: "Ph.D.", criteria: "Master's degree | Research proposal | Interview", seats: 30 },
];

export default function AdmissionsContent() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", program: "", city: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 bg-[#050810] relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-0 inset-x-0 bg-gradient-to-b from-blue-500/5 to-transparent h-64 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-6">
              Admissions {new Date().getFullYear()}–{new Date().getFullYear() + 1}
            </span>
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-6">
              Begin Your <span className="gradient-text">Journey</span>
            </h1>
            <p className="text-[#94a3b8] text-xl max-w-2xl mx-auto">
              Applications are open for all programs. Join 40,000+ students building the future at LJ University.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-[#0a0f1e] border-y border-[#1a2744]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: BookOpen, value: "70+", label: "Programs" },
              { icon: Users, value: "40K+", label: "Students" },
              { icon: Award, value: "NAAC A+", label: "Accredited" },
              { icon: Clock, value: "100%", label: "Placement Support" },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <Icon size={20} className="text-blue-400" />
                <div className="text-2xl font-black gradient-text-blue">{value}</div>
                <div className="text-[#64748b] text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Steps */}
      <section className="py-20 bg-[#050810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">How to Apply</h2>
            <p className="text-[#64748b] max-w-xl mx-auto">A simple, streamlined process to get you started.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-6 border border-[#1a2744] relative overflow-hidden group hover:border-blue-500/30 transition-all"
              >
                <div className="text-6xl font-black text-[#1a2744] absolute top-4 right-4 leading-none select-none">{step.number}</div>
                <div className="relative z-10">
                  <div className="text-blue-400 font-bold text-sm mb-2">{step.number}</div>
                  <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-[#64748b] text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility Table */}
      <section className="py-20 bg-[#0a0f1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Eligibility Criteria</h2>
            <p className="text-[#64748b]">Key requirements for major programs. Contact us for detailed information.</p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1a2744]">
                  <th className="text-left py-4 px-4 text-[#64748b] font-semibold text-sm">Program</th>
                  <th className="text-left py-4 px-4 text-[#64748b] font-semibold text-sm">Eligibility Criteria</th>
                  <th className="text-right py-4 px-4 text-[#64748b] font-semibold text-sm">Intake</th>
                </tr>
              </thead>
              <tbody>
                {requirements.map((req, i) => (
                  <motion.tr
                    key={req.program}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-[#1a2744]/50 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 px-4 text-white font-semibold text-sm">{req.program}</td>
                    <td className="py-4 px-4 text-[#94a3b8] text-sm">{req.criteria}</td>
                    <td className="py-4 px-4 text-right">
                      <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20">
                        {req.seats} seats
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="py-20 bg-[#050810]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Get Free Counseling</h2>
            <p className="text-[#64748b]">Submit your details and our team will reach out within 24 hours.</p>
          </motion.div>

          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-2xl p-12 border border-green-500/30 text-center">
              <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
              <h3 className="text-white text-2xl font-bold mb-2">Thank You!</h3>
              <p className="text-[#94a3b8]">We&apos;ll contact you within 24 hours for a free counseling session.</p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-8 border border-[#1a2744] space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: "name", label: "Full Name", placeholder: "Arjun Patel", type: "text" },
                  { key: "email", label: "Email Address", placeholder: "arjun@example.com", type: "email" },
                  { key: "phone", label: "Phone Number", placeholder: "+91 98765 43210", type: "tel" },
                  { key: "city", label: "City", placeholder: "Ahmedabad", type: "text" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-sm font-medium text-[#94a3b8] mb-2">{field.label}</label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      required
                      className="w-full bg-[#050810] border border-[#1a2744] rounded-xl px-4 py-3 text-white placeholder-[#475569] focus:outline-none focus:border-blue-500/60 transition-colors text-sm"
                      value={formData[field.key as keyof typeof formData]}
                      onChange={(e) => setFormData((f) => ({ ...f, [field.key]: e.target.value }))}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#94a3b8] mb-2">Program of Interest</label>
                <select
                  required
                  className="w-full bg-[#050810] border border-[#1a2744] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/60 transition-colors text-sm"
                  value={formData.program}
                  onChange={(e) => setFormData((f) => ({ ...f, program: e.target.value }))}
                >
                  <option value="">Select a program</option>
                  <option>B.E. Engineering</option>
                  <option>BBA / MBA</option>
                  <option>BCA / MCA</option>
                  <option>B.Pharm / M.Pharm</option>
                  <option>BPT / MPT</option>
                  <option>B.Arch / B.Des</option>
                  <option>B.Sc / M.Sc</option>
                  <option>Ph.D.</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#94a3b8] mb-2">Message (Optional)</label>
                <textarea
                  rows={3}
                  placeholder="Any specific questions or requirements..."
                  className="w-full bg-[#050810] border border-[#1a2744] rounded-xl px-4 py-3 text-white placeholder-[#475569] focus:outline-none focus:border-blue-500/60 transition-colors text-sm resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData((f) => ({ ...f, message: e.target.value }))}
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold rounded-xl hover:from-blue-500 hover:to-violet-500 transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
              >
                Submit Application
                <ArrowRight size={18} />
              </button>
            </motion.form>
          )}
        </div>
      </section>
    </div>
  );
}
