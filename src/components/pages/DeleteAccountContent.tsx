import Link from "next/link";
import DeleteAccountForm from "@/components/pages/DeleteAccountForm";

const linkCls = "text-[#1D4ED8] hover:text-[#3B82F6] underline break-words";
const h2Cls = "font-heading text-xl sm:text-2xl font-bold text-[#0F172A] mt-12 mb-4";
const pCls = "text-[#334155] leading-relaxed mb-4";
const ulCls = "list-disc pl-6 space-y-2 text-[#334155] leading-relaxed mb-4";

// Server component: the static explanation must be in the exported HTML.
export default function DeleteAccountContent() {
  return (
    <article className="relative z-10 max-w-3xl mx-auto px-6 pt-32 pb-24 break-words">
      <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#0F172A] mb-3">
        Delete Your Account
      </h1>
      <p className="text-[#64748B] text-sm mb-8">Tranquil AI</p>

      <p className={pCls}>
        You can delete your Tranquil AI account and its data at any time. There are two ways to do
        it. Both work for accounts created with email, Google or Apple sign-in.
      </p>

      <h2 className={h2Cls}>Option 1: In the app</h2>
      <p className={pCls}>
        Open Tranquil AI and go to <strong>Profile → Delete Account</strong>.
      </p>

      <h2 className={h2Cls}>Option 2: Use this form</h2>
      <p className={pCls}>
        Enter the email address of your account. We will send a 6-digit code to that address. Enter
        the code to confirm the deletion. No password is needed.
      </p>

      <h2 className={h2Cls}>What is deleted</h2>
      <ul className={ulCls}>
        <li>Your account and profile</li>
        <li>Your chats with Sara</li>
        <li>Voice session records</li>
        <li>Journals</li>
        <li>Gratitude entries</li>
        <li>Mood logs</li>
        <li>Goals and progress</li>
        <li>Notification tokens</li>
        <li>Subscription records held by Tranquil</li>
        <li>Your sign-in record with our authentication provider (Firebase)</li>
      </ul>
      <p className={pCls}>
        Deletion is immediate in our live database. Backups are overwritten within 14 days. See our{" "}
        <Link href="/privacy-policy" className={linkCls}>
          Privacy Policy
        </Link>{" "}
        for more.
      </p>

      <h2 className={h2Cls}>What is not deleted or kept elsewhere</h2>
      <ul className={ulCls}>
        <li>
          Subscriptions are billed by Google Play or the App Store, so deleting your account does{" "}
          <strong>not</strong> cancel billing. Cancel first in Play Store → Subscriptions, or in
          Settings → Apple ID → Subscriptions.
        </li>
        <li>Purchase records are held by Google or Apple under their own policies.</li>
        <li>Server logs are rotated automatically and are not kept indefinitely.</li>
        <li>Database backups are overwritten within 14 days.</li>
        <li>
          Copies held by OpenAI/OpenRouter (AI processing), Resend (email delivery logs) and Meta
          (app event data) are kept under their own retention policies.
        </li>
        <li>
          Sleep data is stored only on your device, in Apple Health or Health Connect. Remove it
          there or by uninstalling the app.
        </li>
      </ul>

      <h2 className={h2Cls}>Delete with this form</h2>
      <noscript>
        <p className={pCls}>
          This form needs JavaScript. You can also delete your account in the app, or email{" "}
          <a href="mailto:support@tranquilai.in" className={linkCls}>
            support@tranquilai.in
          </a>
          .
        </p>
      </noscript>
      <DeleteAccountForm />
    </article>
  );
}
