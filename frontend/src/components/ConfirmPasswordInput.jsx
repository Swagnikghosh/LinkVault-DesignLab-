export default function ConfirmPasswordInput({ confirmPassword, setConfirmPassword }) {
  return (
    <input
      type="password"
      value={confirmPassword}
      onChange={(e) => setConfirmPassword(e.target.value)}
      placeholder="Confirm password"
      className="w-full h-11 px-3 rounded-lg bg-black/40 border border-white/10 text-sm text-white"
    />
  );
}
