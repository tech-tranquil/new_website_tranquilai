# Legal Pages (Privacy Policy, Terms, Account Deletion) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: use superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Restore `https://tranquilai.in/privacy-policy` (linked 14 times from the shipped app, currently 404). Add `/terms` and a self-serve `/delete-account` page so Google Play's Data safety deletion link and Apple's requirements are met.

**Architecture:** This is a static Next.js 15 export (`output: "export"`, `trailingSlash: true`) on GitHub Pages. Each page is a server `page.tsx` with `metadata`, rendering a content component in `src/components/pages/`. The delete form is a client component that calls the backend API from the browser. CORS on the API is already open to all origins.

**Tech Stack:** Next.js 15, React 18, Tailwind 3, framer-motion (optional; plain markup is fine for legal text).

**Spec:** no separate file. The authority is the user's decisions (2026-12-05): option A, a self-serve deletion web form with no support-email requirement, OTP-based so it works for Google/Apple sign-in users. Plus the facts below, gathered from the app and backend code.

## Global Constraints

- Routes: `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx`, `src/app/delete-account/page.tsx`. Content components go in `src/components/pages/PrivacyPolicyContent.tsx`, `TermsContent.tsx` and `DeleteAccountContent.tsx` (`"use client"` only for the delete one).
- Follow the existing page pattern in `src/app/download/page.tsx`: `<main className="min-h-screen gradient-mesh">`, `<ParticleBackground />`, and `metadata` with title `"<Page> — Tranquil AI"`. Content is readable prose: `max-w-3xl mx-auto px-6 pt-32 pb-24` (or similar), headings, lists, and the site's colour palette (`#0F172A` text, `#1D4ED8`/`#3B82F6` accents). The pages must render well on mobile.
- Footer (`src/components/Footer.tsx`): add a small legal row with links to Privacy Policy, Terms of Service and Delete Account. Use `next/link` and the existing link styling. Don't change the nav.
- API base: a constant `API_BASE_URL = "https://api.tranquilai.in"` in `src/lib/constants.ts`. No other host.
- **The delete flow contract (backend; exact):**
  1. `POST {API}/requestDeleteOTP` with body `{"email"}`:
     - 200 → show the code step.
     - 404 → "No Tranquil account uses this email."
     - 429 → "Too many requests. Please wait 10 minutes and try again."
     - 400 or 500, or a network error → show `error` from the JSON if present, otherwise "Something went wrong. Please try again."
  2. `POST {API}/deleteUser` with body `{"email","otp"}`:
     - 200 → a success state ("Your account and its data have been deleted.") with no way back to the form.
     - 400 → "That code is invalid or has expired."
     - 404 → as above.
     - other → the generic message.
  - The code is 6 digits and valid for 10 minutes. After 5 wrong codes the account's codes are locked for 10 minutes. Have a "Resend code" link.
  - Show a confirm checkbox before the final delete: "I understand this permanently deletes my account and cannot be undone." The delete button stays disabled until it's ticked and the code has 6 digits.
  - Send JSON with `Content-Type: application/json`. Never log the code.
- The delete page text **must** include:
  - The app name **Tranquil AI**.
  - Option 1, in the app: **Profile → Delete Account**.
  - Option 2, this form, which works for email, Google and Apple sign-in accounts.
  - **What is deleted:** the account, profile, chats with Sara, voice session records, journals, gratitude entries, mood logs, goals and progress, sleep data synced to Tranquil, notification tokens, and subscription records held by Tranquil. Deletion is immediate in our live database; backups are overwritten within 14 days.
  - **What isn't affected:** subscriptions are billed by Google Play or the App Store, so deleting the account does **not** cancel billing. The page tells users to cancel in Play Store → Subscriptions, or Settings → Apple ID → Subscriptions, first. Purchase records are kept by Google or Apple under their own policies.
- **Privacy policy facts (from the code; use only these, invent nothing):**
  - **Operator:** Tranquil AI. Contact: `support@tranquilai.in`. Governing law: India. Users must be 18+ (or have parental/guardian consent where the law requires it), matching the in-app Terms.
  - **Data we collect:**
    - **Account:** name, email, password (stored hashed), Google/Apple/Facebook sign-in identifiers, timezone.
    - **Onboarding/profile answers.**
    - **Content you create:** chats with the AI companion Sara, voice conversations (audio is streamed for real-time processing), journals (encrypted at rest), prompt journals, gratitude entries, mood logs, goals.
    - **Sleep data** from Apple Health / Health Connect, read only with your permission and only sleep sessions.
    - **Device push-notification token** and device/app information (model, OS version, app version).
    - **Subscription status and store transaction identifiers.** We never receive card details.
  - **How we use it:** to provide the features, personalise responses and insights, send reminders and notifications you enable, verify purchases, and secure accounts (one-time codes by email).
  - **Service providers:**
    - OpenAI and OpenRouter: AI responses and voice processing.
    - Google Firebase: authentication and push notifications.
    - Resend: verification emails.
    - Google Play and Apple: payments.
    - Meta: Facebook login, and app event measurement (installs and in-app events).
    - Microsoft Azure: audio content delivery; no personal data.
    - Our cloud hosting provider for the API and database.
  - We do **not** sell personal data.
  - **Security:** HTTPS everywhere, passwords hashed, journals encrypted at rest, access restricted.
  - **Retention:** kept while the account is active; deleted on account deletion (link to `/delete-account`); backups rotate within 14 days.
  - **Your rights:** access, correction, deletion and withdrawal of consent, under India's Digital Personal Data Protection Act, 2023, and other applicable law, exercised via `support@tranquilai.in` or the in-app tools.
  - **Not medical care:** the app isn't a substitute for professional care. In a crisis, contact local emergency services.
  - **Changes:** the policy is posted on this page, with a "Last updated: 5 December 2026" line at the top.
- **Terms:** port the in-app Terms text **verbatim** from the mobile app's `lib/Onboarding/terms_conditions_screen.dart`, lines 207–267 (sections in order; it's copied into the brief appendix). Replace the in-app dynamic "Effective Date" with "Last updated: 5 December 2026", and link "Privacy Policy" to `/privacy-policy`.
- Verification: `npm ci` (or `npm install` if the lockfile mismatches, without committing lockfile churn unless it's needed), then `npm run build` and `npm run lint`. `out/privacy-policy/index.html`, `out/terms/index.html` and `out/delete-account/index.html` must exist.
- Branch `legal-pages` (already created). Never push or merge to `main` (pushing `main` deploys the live site; that's user-gated). Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. Someone with a Google or Apple account uses the form → OTP path only, no password field anywhere.
2. Double-clicking Delete, or a slow network → a single request, and the button is disabled while it's in flight.
3. Emails with uppercase or surrounding spaces → trimmed before sending.
4. A JS-disabled visitor or crawler (Play reviewer) still sees the full text explanation. The form can require JS, but the instructions must be in the static HTML.
5. Long legal text on a 360px-wide phone → no horizontal scroll.

---

### Task 1: Privacy policy, Terms, and footer links

**Files:** Create the two routes and their content components. Modify `Footer.tsx` and `src/lib/constants.ts` (add `API_BASE_URL`).

- [ ] **Step 1:** Write `PrivacyPolicyContent.tsx` from the facts above and `TermsContent.tsx` from the appendix text.
- [ ] **Step 2:** Add the routes and the footer legal row.
- [ ] **Step 3:** `npm run build` and `npm run lint` pass, and `out/privacy-policy/index.html` and `out/terms/index.html` exist and contain the headings.
- [ ] **Step 4:** Commit with `feat: privacy policy and terms pages, footer legal links`.

### Task 2: Self-serve delete-account page

**Files:** Create `src/app/delete-account/page.tsx` and `src/components/pages/DeleteAccountContent.tsx`.

- [ ] **Step 1:** Static explanatory sections (the required text above), rendered server-side so they're in the HTML.
- [ ] **Step 2:** A client form component implementing the contract: steps email → code + confirm → done, a resend link, disabled-while-pending, and error mapping.
- [ ] **Step 3:** `npm run build` and `npm run lint` pass. `out/delete-account/index.html` contains "Profile → Delete Account" and "Tranquil AI" in the static HTML.
- [ ] **Step 4:** Commit with `feat: self-serve account deletion page`.

## Out of scope
- Deploy (merge or push to `main`): user-gated. After it's live, the user enters `https://tranquilai.in/delete-account` and `https://tranquilai.in/privacy-policy` in Play Console (Data safety, and App content → Privacy policy) and App Store Connect.
- Backend endpoints: `backend-pg` plan `2026-12-05-otp-hardening-and-account-deletion.md`. The delete form only works once that's deployed.
