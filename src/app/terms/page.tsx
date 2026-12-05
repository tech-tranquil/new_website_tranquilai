import { Metadata } from "next";
import ParticleBackground from "@/components/ParticleBackground";
import TermsContent from "@/components/pages/TermsContent";

export const metadata: Metadata = {
  title: "Terms of Service — Tranquil AI",
  description: "The terms and conditions for using the Tranquil AI app.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen gradient-mesh">
      <ParticleBackground />
      <TermsContent />
    </main>
  );
}
