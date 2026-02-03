export default function ViewOnceToggle({ viewOnce, setViewOnce }) {
  return (
    <div className="inline-flex items-center gap-3 whitespace-nowrap">
      <input
        id="viewOnce"
        type="checkbox"
        checked={viewOnce}
        onChange={(e) => setViewOnce(e.target.checked)}
        className="w-4 h-4 accent-indigo-500"
      />
      <label
        htmlFor="viewOnce"
        className="text-sm text-gray-300 cursor-pointer select-none"
      >
        View only once
      </label>
    </div>
  );
}
