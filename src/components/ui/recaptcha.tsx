"use client";

import { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

interface ReCaptchaProps {
  onVerify: (token: string | null) => void;
}

export function ReCaptchaCheckbox({ onVerify }: ReCaptchaProps) {
  const captchaRef = useRef<ReCAPTCHA>(null);
  const [isChecked, setIsChecked] = useState(false);

  // Determine if we should show dev fallback (computed, not state)
  const isTestKey = !RECAPTCHA_SITE_KEY ||
    RECAPTCHA_SITE_KEY === "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI" ||
    RECAPTCHA_SITE_KEY === "YOUR_RECAPTCHA_SITE_KEY_HERE";

  const handleChange = (token: string | null) => {
    setIsChecked(!!token);
    onVerify(token);
  };

  const handleExpired = () => {
    setIsChecked(false);
    onVerify(null);
  };

  // Dev fallback - looks like a clean, professional checkbox
  if (isTestKey) {
    return (
      <div className="flex items-start gap-3 p-4 border border-gray-300/30 bg-white/5 rounded-xl">
        <label className="flex items-start gap-3 cursor-pointer" htmlFor="dev-recaptcha-checkbox">
          <input
            id="dev-recaptcha-checkbox"
            type="checkbox"
            className="mt-1 w-5 h-5 rounded border-gray-400 text-[#886DFF] focus:ring-[#886DFF] focus:ring-offset-0 cursor-pointer accent-[#886DFF]"
            checked={isChecked}
            onChange={(e) => {
              setIsChecked(e.target.checked);
              onVerify(e.target.checked ? "dev-token-pass" : null);
            }}
          />
          <div className="flex flex-col">
            <span className="text-gray-700 text-sm font-medium">
              I&apos;m not a robot
            </span>
            <span className="text-gray-500 text-xs mt-0.5">
              Development mode — Configure reCAPTCHA keys for production
            </span>
          </div>
        </label>
      </div>
    );
  }

  return (
    <div className="flex justify-center">
      <ReCAPTCHA
        ref={captchaRef}
        sitekey={RECAPTCHA_SITE_KEY}
        onChange={handleChange}
        onExpired={handleExpired}
        theme="light"
        size="normal"
        hl="en"
      />
    </div>
  );
}

export function useReCaptcha() {
  const [token, setToken] = useState<string | null>(null);

  const handleVerify = (newToken: string | null) => {
    setToken(newToken);
  };

  const resetCaptcha = () => {
    setToken(null);
  };

  return {
    token,
    resetCaptcha,
    ReCaptchaComponent: <ReCaptchaCheckbox onVerify={handleVerify} />,
  };
}
