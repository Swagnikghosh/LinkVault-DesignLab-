export default function PasswordInput({ password, setPassword }) {
  return (
    <input
      type="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="Protect with a password"
      className="w-full h-11 px-3 rounded-lg bg-black/40 border border-white/10 text-sm text-white"
    />
  );
}
