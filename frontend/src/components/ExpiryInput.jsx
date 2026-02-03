export default function ExpiryInput({ expiry, setExpiry }) {
  return (
    <input
      type="datetime-local"
      value={expiry}
      onChange={(e) => setExpiry(e.target.value)}
      className="w-full h-11 px-3 rounded-lg bg-black/40 border border-white/10 text-sm text-white"
    />
  );
}
