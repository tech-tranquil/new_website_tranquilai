import { Metadata } from "next";
import ParticleBackground from "@/components/ParticleBackground";
import PrivacyPolicyContent from "@/components/pages/PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy — Tranquil AI",
  description:
    "How Tranquil AI collects, uses, shares and protects your personal data, and how you can exercise your rights.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen gradient-mesh">
      <ParticleBackground />
      <PrivacyPolicyContent />
    </main>
  );
}
