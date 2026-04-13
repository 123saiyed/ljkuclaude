import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProgramsContent from "@/components/sections/ProgramsContent";

export const metadata: Metadata = {
  title: "Programs",
  description: "Explore 70+ undergraduate, postgraduate, diploma, and doctoral programs at LJ University.",
};

export default function ProgramsPage() {
  return (
    <>
      <Navbar />
      <main>
        <ProgramsContent />
      </main>
      <Footer />
    </>
  );
}
