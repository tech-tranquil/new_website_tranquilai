"use client";

import { useEffect, useRef, useState } from "react";
import { API_BASE_URL } from "@/lib/constants";

type Step = "email" | "code" | "done";

const GENERIC = "Something went wrong. Please try again.";
const NOT_FOUND = "No Tranquil account uses this email.";
const RATE_LIMIT = "Too many requests. Please wait 10 minutes and try again.";
const BAD_CODE = "That code is invalid or has expired.";

const inputCls =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]";
const btnCls =
  "rounded-full px-6 py-3 font-semibold text-white bg-[#1D4ED8] hover:bg-[#3B82F6] disabled:opacity-50 disabled:cursor-not-allowed transition-colors";

async function post(path: string, body: object) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  let data: { error?: unknown } | null = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  const apiError =
    data && typeof data.error === "string" && data.error ? data.error : null;
  return { status: res.status, ok: res.ok, apiError };
}

export default function DeleteAccountForm() {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const inFlight = useRef(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const otpRef = useRef<HTMLInputElement>(null);

  const prevStep = useRef<Step>(step);
  useEffect(() => {
    if (prevStep.current === step) return;
    prevStep.current = step;
    if (step === "code") otpRef.current?.focus();
    else if (step === "email") emailRef.current?.focus();
  }, [step]);

  const cleanEmail = email.trim().toLowerCase();

  async function run(fn: () => Promise<void>) {
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    setError(null);
    setInfo(null);
    try {
      await fn();
    } catch {
      setError(GENERIC);
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  const sendCode = (resend: boolean) =>
    run(async () => {
      if (!cleanEmail) {
        setError("Please enter your email address.");
        return;
      }
      const r = await post("/requestDeleteOTP", { email: cleanEmail });
      if (r.status === 200) {
        setStep("code");
        if (resend) {
          setOtp("");
          setConfirmed(false);
          setInfo("A new code has been sent.");
          otpRef.current?.focus();
        }
      } else if (r.status === 404) setError(NOT_FOUND);
      else if (r.status === 429) setError(RATE_LIMIT);
      else if (r.status >= 500) setError(GENERIC);
      else setError(r.apiError ?? GENERIC);
    });

  const deleteAccount = () =>
    run(async () => {
      if (!confirmed || otp.length !== 6) return;
      const r = await post("/deleteUser", { email: cleanEmail, otp });
      if (r.status === 200) setStep("done");
      else if (r.status === 400) setError(BAD_CODE);
      else if (r.status === 404) setError(NOT_FOUND);
      else setError(GENERIC);
    });

  if (step === "done") {
    return (
      <div role="status" className="rounded-2xl bg-white/80 border border-slate-200 p-6">
        <p className="text-[#0F172A] font-semibold">
          Your account and its data have been deleted.
        </p>
        <p className="mt-3 text-[#334155]">
          If you had a subscription, cancel it in Google Play or the App Store to stop billing.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white/80 border border-slate-200 p-6">
      {step === "email" ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendCode(false);
          }}
          className="space-y-4"
        >
          <label htmlFor="da-email" className="block text-[#0F172A] font-medium">
            Account email
          </label>
          <input
            id="da-email"
            ref={emailRef}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "da-error" : undefined}
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
          />
          <button type="submit" disabled={pending} className={btnCls}>
            {pending ? "Sending..." : "Send code"}
          </button>
        </form>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            deleteAccount();
          }}
          className="space-y-4"
        >
          <p className="text-[#334155]">
            We sent a 6-digit code to <strong>{cleanEmail}</strong>. It is valid for at least 10 minutes.
          </p>
          <label htmlFor="da-otp" className="block text-[#0F172A] font-medium">
            6-digit code
          </label>
          <input
            id="da-otp"
            ref={otpRef}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "da-error da-otp-hint" : "da-otp-hint"}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
            className={inputCls}
          />
          <p id="da-otp-hint" className="text-sm text-[#64748B]">
            After 5 wrong attempts, wait 10 minutes before trying again.
          </p>
          <label className="flex items-start gap-3 text-[#334155]">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0"
            />
            <span>I understand this permanently deletes my account and cannot be undone.</span>
          </label>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={pending || !confirmed || otp.length !== 6}
              className="rounded-full px-6 py-3 font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {pending ? "Working..." : "Delete my account"}
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => sendCode(true)}
              className="text-[#1D4ED8] hover:text-[#3B82F6] underline disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Resend code
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => {
                setStep("email");
                setOtp("");
                setConfirmed(false);
                setError(null);
                setInfo(null);
              }}
              className="text-[#1D4ED8] hover:text-[#3B82F6] underline disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Use a different email
            </button>
          </div>
        </form>
      )}
      {error && (
        <p id="da-error" role="alert" className="mt-4 text-red-600">
          {error}
        </p>
      )}
      {info && !error && (
        <p role="status" className="mt-4 text-[#334155]">
          {info}
        </p>
      )}
    </div>
  );
}
