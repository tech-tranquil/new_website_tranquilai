import Link from "next/link";

const linkCls = "text-[#1D4ED8] hover:text-[#3B82F6] underline break-words";
const h2Cls = "font-heading text-xl sm:text-2xl font-bold text-[#0F172A] mt-12 mb-4";
const pCls = "text-[#334155] leading-relaxed mb-4";
const ulCls = "list-disc pl-6 space-y-2 text-[#334155] leading-relaxed mb-4";

const Email = () => (
  <a href="mailto:support@tranquilai.in" className={linkCls}>
    support@tranquilai.in
  </a>
);

export default function PrivacyPolicyContent() {
  return (
    <article className="relative z-10 max-w-3xl mx-auto px-6 pt-32 pb-24 break-words">
      <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#0F172A] mb-3">
        Privacy Policy
      </h1>
      <p className="text-[#64748B] text-sm mb-8">Last updated: 5 December 2026</p>

      <p className={pCls}>
        This Privacy Policy explains how Tranquil AI, operated by Tranquil Labs Private Limited (&quot;Tranquil AI&quot;,
        &quot;we&quot;, &quot;us&quot;), collects, uses, shares and protects your personal data when you use the
        Tranquil AI mobile app and related services. By using the app you agree to the practices
        described here. Our <Link href="/terms" className={linkCls}>Terms of Service</Link> also
        apply. You must be 18 or older, or have parental or guardian consent where the law
        requires it.
      </p>

      <h2 className={h2Cls}>1. Data we collect</h2>
      <ul className={ulCls}>
        <li>
          <strong>Account:</strong> name, email, password (stored hashed), Google, Apple or
          Facebook sign-in identifiers, and timezone.
        </li>
        <li>
          <strong>Onboarding and profile answers</strong> you give us.
        </li>
        <li>
          <strong>Content you create:</strong> chats with our AI companion Sara, voice
          conversations (audio is streamed for real-time processing), journals (encrypted at
          rest), prompt journals, gratitude entries, mood logs and goals.
        </li>
        <li>
          <strong>Sleep data:</strong> with your permission, the app reads sleep sessions from, and
          writes sleep sessions to, Apple Health or Health Connect. This data stays on your device
          and is not sent to our servers.
        </li>
        <li>
          <strong>Device information:</strong> your push-notification token, and device and app
          information (model, OS version, app version).
        </li>
        <li>
          <strong>Logs:</strong> our application and proxy server logs may include your user ID
          and IP address. They are rotated automatically.
        </li>
        <li>
          <strong>Subscription status and store transaction identifiers.</strong> We never
          receive your card details.
        </li>
      </ul>

      <h2 className={h2Cls}>2. How we use your data</h2>
      <ul className={ulCls}>
        <li>To provide the app&apos;s features.</li>
        <li>To personalise responses and insights.</li>
        <li>To send reminders and notifications that you enable.</li>
        <li>To verify purchases.</li>
        <li>To secure accounts, including one-time codes sent by email.</li>
      </ul>

      <h2 className={h2Cls}>3. Service providers</h2>
      <p className={pCls}>
        We share data with the following providers only as needed to run the app:
      </p>
      <ul className={ulCls}>
        <li>OpenAI and OpenRouter: AI responses and voice processing.</li>
        <li>Google Firebase: authentication and push notifications.</li>
        <li>Resend: verification emails.</li>
        <li>Google Play and Apple: payments.</li>
        <li>Meta: Facebook login, and app event measurement (installs and in-app events).</li>
        <li>Microsoft Azure: audio content delivery. No personal data is involved.</li>
        <li>Our cloud hosting provider for the API and database.</li>
      </ul>
      <p className={pCls}>
        We do <strong>not</strong> sell your personal data.
      </p>

      <p className={pCls}>
        <strong>Where data is processed:</strong> our service providers, such as OpenAI, may
        process data outside India.
      </p>

      <h2 className={h2Cls}>4. Security</h2>
      <p className={pCls}>
        We use HTTPS everywhere, store passwords hashed, encrypt journals at rest and restrict
        access to your data. No system can guarantee complete security.
      </p>

      <h2 className={h2Cls}>5. Retention and deletion</h2>
      <p className={pCls}>
        We keep your data while your account is active. When you delete your account, your data
        is deleted immediately from our live database, and database backups are overwritten within 14
        days. Server logs are rotated automatically by size and are not kept indefinitely. Third
        parties keep their own copies under their own policies: OpenAI and OpenRouter (AI
        processing), Resend (email delivery logs), Meta (app event data), and Google Play and Apple
        (purchase records). Sleep data stays on your device; remove it in Apple Health or Health
        Connect, or by uninstalling the app. You can delete
        your account in the app or on our{" "}
        <Link href="/delete-account" className={linkCls}>account deletion page</Link>.
      </p>

      <h2 className={h2Cls}>6. Your rights</h2>
      <p className={pCls}>
        Under India&apos;s Digital Personal Data Protection Act, 2023, and other applicable law,
        you have the right to access your data, correct it, delete it, and withdraw your
        consent. You can exercise these rights through the in-app tools or by emailing <Email />.
      </p>

      <h2 className={h2Cls}>7. Not medical care</h2>
      <p className={pCls}>
        Tranquil AI is not a substitute for professional medical or mental health care. If you
        are in a crisis, contact your local emergency services.
      </p>

      <h2 className={h2Cls}>8. Changes to this policy</h2>
      <p className={pCls}>
        We will post any changes on this page and update the &quot;Last updated&quot; date at the
        top.
      </p>

      <h2 className={h2Cls}>9. Governing law</h2>
      <p className={pCls}>This policy is governed by the laws of India.</p>

      <h2 className={h2Cls}>10. Contact us</h2>
      <p className={pCls}>
        For questions, requests or complaints about your data, email <Email />.
      </p>
    </article>
  );
}
