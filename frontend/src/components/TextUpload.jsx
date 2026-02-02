export default function TextUpload({ text, setText }) {
  return (
    <div className="relative group">
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500/20 to-purple-500/20 blur opacity-0 group-focus-within:opacity-100 transition" />

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text here..."
        rows={4}
        className="
          relative z-10 w-full rounded-xl p-4
          bg-[#0f0f0f] text-white placeholder-gray-500
          border border-white/10
          focus:outline-none focus:ring-2 focus:ring-pink-500/30
          transition
        "
      />
    </div>
  );
}
