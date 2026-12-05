import Link from "next/link";
import type { ReactNode } from "react";

const linkCls = "text-[#1D4ED8] hover:text-[#3B82F6] underline break-words";
const h2Cls = "font-heading text-xl sm:text-2xl font-bold text-[#0F172A] mt-12 mb-4";
const pCls = "text-[#334155] leading-relaxed mb-4";
const ulCls = "list-disc pl-6 space-y-2 text-[#334155] leading-relaxed mb-4";

const P = ({ children }: { children: ReactNode }) => <p className={pCls}>{children}</p>;
const UL = ({ items }: { items: string[] }) => (
  <ul className={ulCls}>
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
);
const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h2 className={h2Cls}>{title}</h2>
    {children}
  </section>
);

export default function TermsContent() {
  return (
    <article className="relative z-10 max-w-3xl mx-auto px-6 pt-32 pb-24 break-words">
      <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#0F172A] mb-3">
        Tranquil AI – Terms &amp; Conditions
      </h1>
      <p className="text-[#64748B] text-sm mb-8">Last updated: 5 December 2026</p>

      <Section title="1. Acceptance of Terms">
        <P>
          By downloading, installing, registering for, or using Tranquil AI, you confirm that you
          have read, understood, and agreed to these Terms. You also confirm that you are at least
          18 years old, or that you have obtained proper consent from a parent or guardian if
          required by the laws of your jurisdiction.
        </P>
      </Section>

      <Section title="2. Nature of Services">
        <P>
          Tranquil AI provides wellness support through journaling, guided exercises, reflective
          tools, and AI-powered interactions. These features are designed to encourage healthy
          habits and provide general emotional support.
        </P>
        <P>You understand and agree that:</P>
        <UL
          items={[
            "The App is intended only as a self-help and wellness aid.",
            "It is not a substitute for professional medical advice, psychiatric treatment, or therapy.",
            "If you have a medical or psychological condition, you should seek professional care from a qualified health provider.",
          ]}
        />
      </Section>

      <Section title="3. User Responsibilities">
        <P>When using Tranquil AI, you agree to:</P>
        <UL
          items={[
            "Provide accurate information during registration and usage.",
            "Use the App only for lawful and appropriate purposes.",
            "Refrain from harassing, misusing, or attempting to disrupt the App's services.",
          ]}
        />
        <P>Your access may be suspended or terminated if these Terms are violated.</P>
      </Section>

      <Section title="4. Disclaimers & Limitation of Liability">
        <P>
          <strong>General Disclaimer</strong> – The App is provided on an &quot;as is&quot; and
          &quot;as available&quot; basis. We make no guarantees regarding accuracy, reliability,
          or specific outcomes from using the App.
        </P>
        <P>
          <strong>Mental Health Disclaimer</strong> – The App cannot replace diagnosis, treatment,
          or therapy by licensed professionals.
        </P>
        <P>
          <strong>Crisis Situations</strong> – The App is not designed for emergency or crisis
          situations. If you are experiencing suicidal thoughts, self-harm urges, or any other
          crisis, please contact local emergency services or a qualified health professional
          immediately.
        </P>
        <P>
          <strong>Limitation of Liability</strong> – Tranquil AI, its founders, employees, and
          partners shall not be liable for any harm, injury, loss, or adverse outcome resulting
          from use of the App, including but not limited to cases of self-harm, suicide attempts,
          or mental health deterioration.
        </P>
      </Section>

      <Section title="5. Privacy & Data Handling">
        <P>
          We are committed to protecting your privacy and handling your data responsibly. When you
          use the App, your interactions (including journal entries, reflections, and activity
          logs) may be processed securely by our technology to provide personalized insights and
          improve your experience.
        </P>
        <P>
          We employ reasonable safeguards to protect your information, but you acknowledge that no
          system can guarantee complete confidentiality.
        </P>
        <P>
          For full details, please review our{" "}
          <Link href="/privacy-policy" className={linkCls}>Privacy Policy</Link>. By using the
          App, you consent to the practices described in our{" "}
          <Link href="/privacy-policy" className={linkCls}>Privacy Policy</Link>.
        </P>
      </Section>

      <Section title="6. Subscriptions, Payments & Cancellations">
        <P>
          Some features of Tranquil AI are available on a paid subscription basis. By subscribing,
          you agree to:
        </P>
        <UL
          items={[
            "The pricing and billing terms presented at the time of purchase.",
            "Automatic renewal of subscriptions unless canceled in accordance with the applicable app store's policies.",
            "Refunds, if applicable, being governed by the respective app store provider's rules.",
          ]}
        />
      </Section>

      <Section title="7. Third-Party Services">
        <P>
          Certain features may rely on third-party services or integrations. While we carefully
          choose our partners, Tranquil AI is not responsible for errors, interruptions, or
          damages that may result from third-party services.
        </P>
      </Section>

      <Section title="8. Intellectual Property">
        <P>
          All content, technology, and design elements of the App are owned or licensed by
          Tranquil AI. You may not copy, reproduce, modify, or distribute any part of the App
          without our prior written consent.
        </P>
      </Section>

      <Section title="9. Modification of Terms">
        <P>
          We may update these Terms periodically to reflect legal, business, or service changes.
          Updated Terms will be posted within the App, and continued use after updates constitutes
          acceptance of the revised Terms.
        </P>
      </Section>

      <Section title="10. Governing Law">
        <P>
          These Terms shall be governed by and interpreted under the laws of India. Any disputes
          arising from these Terms shall fall under the exclusive jurisdiction of the courts of
          Faridabad, Haryana.
        </P>
      </Section>

      <Section title="11. Contact Us">
        <P>For questions or concerns regarding these Terms, please reach out to us at:</P>
        <P>
          📧{" "}
          <a href="mailto:support@tranquilai.in" className={linkCls}>
            support@tranquilai.in
          </a>
        </P>
      </Section>
    </article>
  );
}
