import { Metadata } from "next";
import ParticleBackground from "@/components/ParticleBackground";
import DeleteAccountContent from "@/components/pages/DeleteAccountContent";

export const metadata: Metadata = {
  title: "Delete Account — Tranquil AI",
  description:
    "How to delete your Tranquil AI account and data, in the app or with this form.",
};

export default function DeleteAccountPage() {
  return (
    <main className="min-h-screen gradient-mesh">
      <ParticleBackground />
      <DeleteAccountContent />
    </main>
  );
}
