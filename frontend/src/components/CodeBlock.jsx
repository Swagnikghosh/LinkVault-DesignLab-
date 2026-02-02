import { useEffect, useRef } from "react";
import hljs from "highlight.js";

function isProbablyCode(text) {
  if (!text) return false;

  const lines = text.split("\n");

  // very short text is never code
  if (lines.length < 2 && text.length < 80) return false;

  const codeSignals = [
    /\b(import|export|function|class|const|let|var|return|if|else)\b/,
    /=>/,
    /[{()}[\]]/,
    /;\s*$/,
    /^\s{2,}\S/,              // indentation
    /^\s*(def|class)\s+\w+/m, // python
    /<\/?[a-z][\s\S]*>/i,     // html
  ];

  const signalCount = codeSignals.filter((r) => r.test(text)).length;

  // require multiple signals to avoid false positives
  return signalCount >= 2;
}

export default function CodeBlock({ content }) {
  const ref = useRef(null);

  const isCode = isProbablyCode(content);

  useEffect(() => {
    if (isCode && ref.current) {
      hljs.highlightElement(ref.current);
    }
  }, [content, isCode]);

  // 🧾 NORMAL TEXT (NO COLORS)
  if (!isCode) {
    return (
      <div
        className="
          rounded-xl p-4 bg-black/40 border border-white/10
          whitespace-pre-wrap text-gray-200 leading-relaxed
          max-h-[50vh] overflow-y-auto
        "
      >
        {content}
      </div>
    );
  }

  // 💻 CODE (VS CODE STYLE)
  return (
    <pre
      className="
        rounded-xl border border-white/10
        bg-[#0f0f0f]
        max-h-[50vh] overflow-auto
      "
    >
      <code
        ref={ref}
        className="hljs whitespace-pre text-sm leading-relaxed"
      >
        {content}
      </code>
    </pre>
  );
}
