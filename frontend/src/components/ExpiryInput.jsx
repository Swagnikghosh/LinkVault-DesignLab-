export default function ExpiryInput({ expiry, setExpiry }) {
  return (
    <div className="relative group">
      <label className="block text-sm mb-2 text-gray-400">
        Expiry date & time
      </label>

      {/* Glow layer */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/30 via-pink-500/30 to-orange-500/30 blur opacity-0 group-focus-within:opacity-100 transition" />

      {/* Input */}
      <input
        type="datetime-local"
        value={expiry}
        onChange={(e) => setExpiry(e.target.value)}
        className="
          relative z-10 w-full rounded-xl px-4 py-2
          bg-[#0f0f0f] text-white
          border border-white/10
          focus:outline-none
          focus:border-pink-500/60
          focus:ring-2 focus:ring-pink-500/30
          transition
        "
        style={{ colorScheme: "dark" }}
      />
    </div>
  );
}
