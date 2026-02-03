export default function MaxViewsInput({ maxViews, setMaxViews }) {
  return (
    <input
      type="number"
      min="1"
      value={maxViews}
      onChange={(e) => setMaxViews(e.target.value)}
      placeholder="e.g. 5"
      className="w-full h-11 px-3 rounded-lg bg-black/40 border border-white/10 text-sm text-white"
    />
  );
}
