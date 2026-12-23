'use client';

import { useState } from 'react';

/** Small "copy to clipboard" button that sits next to a phone number or email. */
export default function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* Clipboard unavailable (older browser or insecure origin): nothing to do. */
    }
  }

  return (
    <button type="button" className="ja-copy" onClick={copy} aria-label={`Copy ${label}`}>
      <i className={copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'} aria-hidden="true"></i>
      <span className="ja-copy__status" aria-live="polite">{copied ? 'Copied' : ''}</span>
    </button>
  );
}
