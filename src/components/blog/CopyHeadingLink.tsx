"use client";

import { useEffect, useRef, useState } from "react";

export function CopyHeadingLink({ id }: { id: string }) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    },
    [],
  );

  async function copyLink() {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const input = document.createElement("textarea");
      input.value = url;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }

    window.history.replaceState(null, "", `#${id}`);
    setCopied(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      className="heading-copy-link"
      type="button"
      onClick={copyLink}
      aria-label={copied ? "Section link copied" : "Copy link to this section"}
      title={copied ? "Copied" : "Copy section link"}
    >
      <span aria-hidden="true">{copied ? "✓" : "#"}</span>
      <span className="visually-hidden" aria-live="polite">
        {copied ? "Section link copied" : ""}
      </span>
    </button>
  );
}
