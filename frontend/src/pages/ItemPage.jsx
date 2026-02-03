import { useParams, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import CopyLink from "../components/CopyLink";
import CodeBlock from "../components/CodeBlock";

export default function ItemPage() {
  const { id } = useParams();
  const location = useLocation();

  const isFileRoute = location.pathname.startsWith("/file");

  const [text, setText] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);
  const [error, setError] = useState("");

  // 🔒 Password flow
  const [needsPassword, setNeedsPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const currentLink = `${window.location.origin}${location.pathname}${location.search}`;

  const searchParams = new URLSearchParams(location.search);
  const urlSaysProtected = searchParams.get("isProtected") === "true";

  /* ─────────────────────────────
     FETCH ITEM
     ───────────────────────────── */
  const fetchItem = async (providedPassword) => {
    try {
      // 🔁 reset state for a fresh attempt
      setError("");
      setPasswordError("");
      console.log(import.meta.env.VITE_BACK_END_URL);
      const baseUrl = isFileRoute
        ? `${import.meta.env.VITE_BACK_END_URL}/api/v1/item/file/${id}`
        : `${import.meta.env.VITE_BACK_END_URL}/api/v1/item/plainText/${id}`;

      const url = new URL(baseUrl);

      // attach password only if provided
      console.log("providedPassword:", providedPassword);

      if (providedPassword) {
        url.searchParams.set("isProtected", true);
        url.searchParams.set("password", providedPassword);

      }
      console.log(url.toString());
      const res = await fetch(url.toString());

      // 🔒 password required OR incorrect password
      if (res.status === 401) {
        setNeedsPassword(true);
        setPasswordError(
          providedPassword ? "Incorrect password" : ""
        );
        return; // ❗ do NOT throw
      }

      // ❌ expired / view limit reached / consumed
      if (res.status === 403 || res.status === 404) {
        throw new Error("expired");
      }

      if (!res.ok) {
        throw new Error("unknown");
      }

      const data = await res.json();

      // ✅ success
      if (isFileRoute) {
        setFileUrl(data.data.downloadUrl);
      } else {
        setText(data.data.text);
      }

      // cleanup
      setNeedsPassword(false);
      setPassword("");
      setPasswordError("");
    } catch {
      setError("This link has expired or is invalid");
    }
  };





  /* ─────────────────────────────
     INITIAL LOAD (NO PASSWORD)
     ───────────────────────────── */
  useEffect(() => {
    if (urlSaysProtected) {
      setNeedsPassword(true);
      return;
    }

    // Otherwise try fetching directly
    fetchItem();
  }, [id, isFileRoute]);

  const isImage =
    fileUrl && /\.(png|jpe?g|gif|webp)$/i.test(fileUrl);

  /* ─────────────────────────────
     ❌ EXPIRED / INVALID
     ───────────────────────────── */
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0b0f] p-4">
        <div className="form-card text-center animate-cinematic">
          <h1 className="text-2xl font-semibold text-red-400">
            Link expired
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            This link is no longer available.
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Ask the sender to generate a new one.
          </p>
        </div>
      </div>
    );
  }

  /* ─────────────────────────────
     🔒 PASSWORD PAGE
     ───────────────────────────── */
  if (needsPassword) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0b0f] p-4">
        <div className="form-card animate-cinematic flex flex-col gap-4 w-full max-w-md">

          <h2 className="text-xl font-semibold text-center">
            🔒 Password Required
          </h2>

          <p className="text-sm text-gray-400 text-center">
            This content is protected. Enter the password to continue.
          </p>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="
              w-full rounded-xl
              bg-white/10
              border border-white/20
              px-4 py-2
              text-white
              placeholder-gray-500
              focus:outline-none
              focus:border-indigo-400
              focus:ring-2 focus:ring-indigo-400/30
            "
          />

          {passwordError && (
            <p className="text-sm text-red-400 text-center">
              {passwordError}
            </p>
          )}

          <button
            onClick={() => {
              if (!password) {
                setPasswordError("Password is required");
                return;
              }
              fetchItem(password);
            }}
            className="
              w-full py-2 rounded-xl
              bg-indigo-500 hover:bg-indigo-600
              transition text-white
            "
          >
            Unlock
          </button>
        </div>
      </div>
    );
  }

  /* ─────────────────────────────
     ✅ CONTENT PAGE
     ───────────────────────────── */
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0b0f] p-4 relative overflow-hidden">

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-1/3 -left-1/3 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative w-full max-w-2xl animate-cinematic">
        <div
          className={`
            form-card flex flex-col gap-4
            ${!isFileRoute ? "!max-w-6xl px-10" : ""}
          `}
        >

          {/* Header */}
          <div className="text-center space-y-1">
            <h1 className="text-2xl sm:text-3xl font-semibold bg-gradient-to-r from-gray-200 via-gray-100 to-gray-300 bg-clip-text text-transparent">
              {isFileRoute ? "Your file is ready" : "Your content is ready"}
            </h1>

            <p className="text-sm text-gray-400">
              {isFileRoute
                ? "Preview or download the file below"
                : "Read or copy the stored text below"}
            </p>
          </div>

          {/* Copy text (text only) */}
          {!isFileRoute && text && (
            <CopyLink link={text} />
          )}





          {/* TEXT */}
          {!isFileRoute && text && (
            <div className="w-full max-h-[65vh] overflow-y-auto rounded-xl border border-white/10 bg-black/40">
              <CodeBlock content={text} />
            </div>
          )}

          {/* FILE */}
          {isFileRoute && fileUrl && (
            <>
              {isImage && (
                <img
                  src={fileUrl}
                  alt="Uploaded"
                  className="max-w-full rounded-xl border border-white/10"
                />
              )}

              <div className="flex gap-3 flex-wrap justify-center">
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
                >
                  Preview
                </a>

                <button
                  onClick={async () => {
                    try {
                      const response = await fetch(fileUrl);
                      if (!response.ok) throw new Error();

                      const blob = await response.blob();
                      const filename = decodeURIComponent(
                        fileUrl.split("/").pop().split("?")[0]
                      );

                      const blobUrl = window.URL.createObjectURL(blob);
                      const a = document.createElement("a");

                      a.href = blobUrl;
                      a.download = filename;
                      document.body.appendChild(a);
                      a.click();

                      a.remove();
                      window.URL.revokeObjectURL(blobUrl);
                    } catch {
                      alert("Download failed");
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-indigo-500/90 hover:bg-indigo-500 text-white transition"
                >
                  Download
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
