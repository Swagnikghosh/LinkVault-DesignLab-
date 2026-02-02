export default function UploadButton({ onClick, loading }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="
        relative w-full py-3 rounded-xl font-medium
        bg-gradient-to-r from-orange-500 to-pink-500
        text-white
        hover:scale-[1.02]
        transition
        disabled:opacity-50
      "
    >
      <span className="relative z-10">
        {loading ? "Uploading…" : "Upload"}
      </span>

      {!loading && (
        <span className="absolute inset-0 rounded-xl bg-pink-500/30 blur opacity-0 hover:opacity-100 transition" />
      )}
    </button>
  );
}
