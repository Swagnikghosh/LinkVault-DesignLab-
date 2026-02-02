import { useState } from "react";

export default function FileUpload({ file, setFile }) {
  const [dragging, setDragging] = useState(false);

  return (
    <div className="relative w-full">
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
          }
        }}
        className={`
          flex flex-col items-center justify-center
          h-32
          rounded-xl
          border-2 border-dashed
          cursor-pointer
          transition-all duration-200
          ${dragging
            ? "border-indigo-400 bg-indigo-500/10 scale-[1.02]"
            : "border-white/20 hover:border-indigo-400/60 hover:bg-white/5"
          }
        `}
      >
        <input
          type="file"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              setFile(e.target.files[0]);
            }
          }}
        />

        <div className="text-center space-y-1 pointer-events-none">
          <div className="text-2xl">📂</div>

          <p className="text-sm text-gray-300 leading-tight">
            Drag & drop a file
          </p>

          <p className="text-xs text-gray-500">
            or click to browse
          </p>
        </div>
      </label>

      {file && (
        <p className="mt-2 text-xs text-gray-400 truncate">
          Selected: {file.name}
        </p>
      )}
    </div>
  );
}
