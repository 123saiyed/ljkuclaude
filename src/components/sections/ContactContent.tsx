"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, CheckCircle, ArrowRight, MessageCircle } from "lucide-react";
import { universityData } from "@/lib/data/university";

const contactInfo = [
  { icon: Phone, title: "Toll-Free", value: universityData.phone, action: `tel:${universityData.phone}`, color: "text-blue-400 bg-blue-500/10" },
  { icon: Mail, title: "Email", value: universityData.email, action: `mailto:${universityData.email}`, color: "text-violet-400 bg-violet-500/10" },
  { icon: MessageCircle, title: "WhatsApp", value: universityData.whatsapp, action: `https://wa.me/${universityData.whatsapp.replace(/\D/g, "")}`, color: "text-green-400 bg-green-500/10" },
  { icon: MapPin, title: "Campus", value: universityData.location, action: "https://maps.google.com/?q=LJ+University+Ahmedabad", color: "text-amber-400 bg-amber-500/10" },
  { icon: Clock, title: "Office Hours", value: "Mon–Sat: 9 AM – 6 PM", action: null, color: "text-teal-400 bg-teal-500/10" },
];

export default function ContactContent() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 bg-[#050810] relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-6">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-[#94a3b8] text-xl max-w-xl mx-auto">
              We&apos;d love to hear from you. Reach out for admissions, academics, or campus visits.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact grid */}
      <section className="py-20 bg-[#0a0f1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-3xl font-black text-white mb-8">Contact Information</h2>
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-4 glass rounded-xl p-4 border border-[#1a2744] hover:border-blue-500/20 transition-all group"
                >
                  <div className={`w-10 h-10 rounded-xl ${info.color} flex items-center justify-center flex-shrink-0`}>
                    <info.icon size={18} />
                  </div>
                  <div>
                    <div className="text-[#64748b] text-xs uppercase tracking-wider mb-0.5">{info.title}</div>
                    {info.action ? (
                      <a href={info.action} target={info.action.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-white font-medium text-sm hover:text-blue-300 transition-colors">
                        {info.value}
                      </a>
                    ) : (
                      <span className="text-white font-medium text-sm">{info.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Map embed placeholder */}
              <div className="glass rounded-2xl border border-[#1a2744] overflow-hidden h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={32} className="text-blue-400 mx-auto mb-2" />
                  <p className="text-[#64748b] text-sm">LJ Campus, Off S.G. Road</p>
                  <p className="text-[#64748b] text-sm">Ahmedabad — 382210, Gujarat</p>
                  <a href="https://maps.google.com/?q=LJ+University+Ahmedabad" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-400 text-sm mt-3 hover:text-blue-300">
                    Open in Maps <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-black text-white mb-8">Send a Message</h2>

              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-2xl p-12 border border-green-500/30 text-center">
                  <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
                  <h3 className="text-white text-2xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-[#94a3b8]">We&apos;ll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { key: "name", label: "Full Name", placeholder: "Your full name", type: "text" },
                    { key: "email", label: "Email", placeholder: "your@email.com", type: "email" },
                    { key: "phone", label: "Phone", placeholder: "+91 98765 43210", type: "tel" },
                    { key: "subject", label: "Subject", placeholder: "How can we help?", type: "text" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-sm font-medium text-[#94a3b8] mb-2">{field.label}</label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        required
                        className="w-full bg-[#050810] border border-[#1a2744] rounded-xl px-4 py-3 text-white placeholder-[#475569] focus:outline-none focus:border-blue-500/60 transition-colors text-sm"
                        value={form[field.key as keyof typeof form]}
                        onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-sm font-medium text-[#94a3b8] mb-2">Message</label>
                    <textarea
                      rows={4}
                      placeholder="Your message..."
                      required
                      className="w-full bg-[#050810] border border-[#1a2744] rounded-xl px-4 py-3 text-white placeholder-[#475569] focus:outline-none focus:border-blue-500/60 transition-colors text-sm resize-none"
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold rounded-xl hover:from-blue-500 hover:to-violet-500 transition-all shadow-lg shadow-blue-500/20"
                  >
                    Send Message
                    <ArrowRight size={18} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
