export default function PasswordInput({ password, setPassword }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-gray-400">
        Password (optional)
      </label>

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Protect with a password"
        className="
          w-full
          rounded-xl
          bg-white/10
          border border-white/20
          px-4 py-2
          text-sm text-white
          placeholder-gray-500
          focus:outline-none
          focus:border-indigo-400
          focus:ring-2 focus:ring-indigo-400/30
          transition
        "
      />
    </div>
  );
}
