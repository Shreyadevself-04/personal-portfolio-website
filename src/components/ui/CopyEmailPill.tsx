"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";

const RESET_MS = 2000;

export function CopyEmailPill({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return; // clipboard unavailable (insecure context / permission denied)
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), RESET_MS);
  };

  const Icon = copied ? Check : Copy;

  return (
    <>
      <button type="button" onClick={copy} className={cn("btn", copied ? "btn-copied" : "btn-ghost")}>
        <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
        {copied ? "Copied to clipboard!" : email}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </>
  );
}
