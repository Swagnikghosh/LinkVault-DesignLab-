import ModeSelector from "../components/ModeSelector";
import TextUpload from "../components/TextUpload";
import FileUpload from "../components/FileUpload";
import UploadButton from "../components/UploadButton";
import useUpload from "../hooks/useUpload";
import ExpiryInput from "../components/ExpiryInput";
import CopyLink from "../components/CopyLink";
import TypewriterText from "../components/TypewriterText";
import ExpiryCountdown from "../components/ExpiryCountdown";
import PasswordInput from "../components/PasswordInput";


export default function UploadPage() {
  const uploadState = useUpload();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#0b0b0f]">

      {/* 🌑 Ambient dark glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-1/3 -left-1/3 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px]" />
      </div>

      {/* 🔄 Uploading overlay */}
      {uploadState.loading && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-300 text-sm tracking-wide">
              Uploading securely…
            </p>
          </div>
        </div>
      )}

      {/* 🖤 Card wrapper */}
      <div className="relative w-full max-w-lg animate-cinematic">
        <div className="form-card flex flex-col gap-4">


          {/* Header */}
          <div className="space-y-1 text-center">
            <h1
              className="
                text-2xl sm:text-3xl font-semibold
                bg-gradient-to-r from-gray-200 via-gray-100 to-gray-300
                bg-clip-text text-transparent
              "
            >
              <TypewriterText text="LinkVault" />
            </h1>

            <p className="text-sm text-gray-400">
              Secure, temporary sharing
            </p>
          </div>

          {/* Mode selector */}
          <ModeSelector
            mode={uploadState.mode}
            setMode={uploadState.setMode}
          />

          {/* Content */}
          {/* Content */}
          {/* Content */}
          <div className="relative overflow-hidden">
            <div key={uploadState.mode} className="animate-modeSwitch">
              {uploadState.mode === "text" ? (
                <TextUpload
                  text={uploadState.text}
                  setText={uploadState.setText}
                />
              ) : (
                <FileUpload
                  file={uploadState.file}
                  setFile={uploadState.setFile}
                />
              )}
            </div>
          </div>



          {/* Expiry */}
          <ExpiryInput
            expiry={uploadState.expiry}
            setExpiry={uploadState.setExpiry}
          />
          <PasswordInput
            password={uploadState.password}
            setPassword={uploadState.setPassword}
          />


          {/* Upload */}
          <UploadButton
            onClick={uploadState.upload}
            loading={uploadState.loading}
          />

          {/* Error */}
          {uploadState.error && (
            <p className="text-red-400 text-sm text-center animate-fadeIn">
              {uploadState.error}
            </p>
          )}
        </div>
      </div>

      {/* ✅ Success modal */}
      {uploadState.link && !uploadState.loading && (
        <div className="absolute inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-40">

          <div className="relative bg-[#0f0f14] rounded-2xl p-6 w-full max-w-md text-white space-y-4 shadow-2xl animate-cinematic">

            {/* Close */}
            <button
              onClick={() => uploadState.setLink("")}
              className="absolute top-3 right-3 text-gray-500 hover:text-white transition"
              aria-label="Close"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold text-indigo-400">
              Upload successful
            </h2>

            <p className="text-sm text-gray-400">
              Your secure link is ready
            </p>

            <div className="flex items-center gap-2 bg-black/40 p-3 rounded-lg border border-white/10">
              <a
                href={uploadState.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 underline flex-1 truncate"
              >
                {uploadState.link}
              </a>

              <CopyLink link={uploadState.link} />
            </div>

            <ExpiryCountdown expiry={uploadState.expiry} />
          </div>
        </div>
      )}
    </div>
  );
}
