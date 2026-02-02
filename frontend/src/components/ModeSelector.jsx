export default function ModeSelector({ mode, setMode }) {
  return (
    <div className="flex gap-3">
      {["text", "file"].map((m) => (
        <button
          key={m}
          onClick={() => setMode(m)}
          className={`flex-1 py-2 rounded-xl transition-all duration-300
            ${mode === m
              ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg scale-[1.02]"
              : "bg-white/5 text-gray-300 hover:bg-white/10"
            }`}
        >
          {m.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
