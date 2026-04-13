"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { universityData } from "@/lib/data/university";

const footerLinks = {
  Programs: [
    { label: "Engineering & Technology", href: "/programs/undergraduate" },
    { label: "Business & Management", href: "/programs/undergraduate" },
    { label: "Health Sciences", href: "/programs/undergraduate" },
    { label: "Design & Architecture", href: "/programs/undergraduate" },
    { label: "Postgraduate Programs", href: "/programs/postgraduate" },
    { label: "Doctoral (Ph.D.)", href: "/programs/doctoral" },
  ],
  Academics: [
    { label: "Research & Innovation", href: "/academics" },
    { label: "Innovation Village", href: "/academics" },
    { label: "Industry Interface", href: "/placements" },
    { label: "IQAC", href: "/about" },
    { label: "Examination", href: "/academics" },
    { label: "Library", href: "/campus" },
  ],
  University: [
    { label: "About LJU", href: "/about" },
    { label: "Vision & Mission", href: "/about" },
    { label: "Leadership", href: "/about" },
    { label: "Accreditations", href: "/about" },
    { label: "Campus Life", href: "/campus" },
    { label: "Alumni", href: "/about" },
  ],
};

const socialLinks = [
  { abbr: "FB", href: universityData.social.facebook, label: "Facebook" },
  { abbr: "IG", href: universityData.social.instagram, label: "Instagram" },
  { abbr: "TW", href: universityData.social.twitter, label: "Twitter" },
  { abbr: "YT", href: universityData.social.youtube, label: "YouTube" },
  { abbr: "LI", href: universityData.social.linkedin, label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#050810] border-t border-[#1a2744]">
      {/* Glow accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg">
                LJ
              </div>
              <div>
                <div className="text-white font-bold text-lg leading-tight">LJ University</div>
                <div className="text-[10px] text-[#64748b] tracking-widest uppercase">Est. 1982</div>
              </div>
            </Link>

            <p className="text-[#64748b] text-sm leading-relaxed mb-6 max-w-xs">
              A research-driven university igniting intellectual curiosity, nurturing ideas, and harnessing futuristic technologies since 1982.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a href={`tel:${universityData.phone}`} className="flex items-center gap-3 text-sm text-[#64748b] hover:text-blue-400 transition-colors group">
                <Phone size={14} className="text-blue-500 flex-shrink-0" />
                <span>Toll-free: {universityData.phone}</span>
              </a>
              <a href={`mailto:${universityData.email}`} className="flex items-center gap-3 text-sm text-[#64748b] hover:text-blue-400 transition-colors">
                <Mail size={14} className="text-blue-500 flex-shrink-0" />
                <span>{universityData.email}</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-[#64748b]">
                <MapPin size={14} className="text-blue-500 flex-shrink-0 mt-0.5" />
                <span>{universityData.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map(({ abbr, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-[#0d1526] border border-[#1a2744] flex items-center justify-center text-[#64748b] hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-200 text-xs font-bold"
                >
                  {abbr}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="flex items-center gap-1 text-sm text-[#64748b] hover:text-white transition-colors group"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[#1a2744] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#475569] text-sm">
            © {new Date().getFullYear()} Lok Jagruti Kendra University. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-[#475569]">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
            <Link href="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
