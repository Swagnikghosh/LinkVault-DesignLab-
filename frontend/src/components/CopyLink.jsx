export default function CopyLink({ link }) {
  const handleCopy = () => {
    try {
      // fallback-safe copy
      const textarea = document.createElement("textarea");
      textarea.value = link;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);

      //alert("Link copied to clipboard");
    } catch (err) {
      console.error(err);
      alert("Failed to copy link");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition text-sm text-gray-300"
    >
      Copy
    </button>
  );
}
