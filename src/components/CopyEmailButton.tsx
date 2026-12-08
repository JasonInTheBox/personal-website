"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

type CopyEmailButtonProps = {
  className?: string;
  label?: string;
};

export function CopyEmailButton({ className = "text-link", label = "Copy email" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <button
      type="button"
      className={className}
      onClick={handleCopy}
      aria-label={`Copy email address ${siteConfig.email}`}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span>{copied ? "Copied email" : label}</span>
    </button>
  );
}
