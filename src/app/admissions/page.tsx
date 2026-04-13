import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AdmissionsContent from "@/components/sections/AdmissionsContent";

export const metadata: Metadata = {
  title: "Admissions",
  description: "Apply to LJ University — Ahmedabad's premier research-driven university. 70+ programs. Admissions open.",
};

export default function AdmissionsPage() {
  return (
    <>
      <Navbar />
      <main>
        <AdmissionsContent />
      </main>
      <Footer />
    </>
  );
}
