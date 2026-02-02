import { useState } from "react";

export default function CopyLink({ link }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copy}
      className="px-3 py-1 text-sm rounded-lg border flex items-center gap-1"
    >
      {copied ? "✔ Copied" : "📋 Copy"}
    </button>
  );
}
