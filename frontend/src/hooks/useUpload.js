import { useState } from "react";
import { uploadText, uploadFile } from "../services/uploadApi";

export default function useUpload() {
  const [mode, setMode] = useState("text");
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [expiry, setExpiry] = useState("");
  const [password, setPassword] = useState(""); // ✅ NEW
  const [link, setLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const upload = async () => {
    if (!expiry) {
      setError("Please select an expiry time");
      return;
    }

    const expiryDate = new Date(expiry);
    const now = new Date();

    if (expiryDate <= now) {
      setError("Expiry time must be greater than current time");
      return;
    }

    const startTime = Date.now(); // ⏱️ START TIMER

    try {
      setLoading(true);
      setError("");

      const expiresAtISO = new Date(expiry).toISOString();

      let data;

      if (mode === "text") {
        if (!text.trim()) {
          throw new Error("Text cannot be empty");
        }

        data = await uploadText(text, expiresAtISO, password); // ✅ pass password
      } else {
        if (!file) {
          throw new Error("Please select a file");
        }

        data = await uploadFile(file, expiresAtISO, password); // ✅ pass password
      }
    
      //console.log(data);
      const url =mode=="text"?data.data.url:data.data.localUrl;



      // extract id safely
      const id = url.split("?")[0].split("/").pop();

      // YOU already know this
      const isProtected = Boolean(password);

      // 🔗 LINK GENERATION
      if (mode !== "text") {
        setLink(
          `http://localhost:5173/file/${id}${isProtected ? "?isProtected=true" : "?isProtected=false"
          }`
        );
      } else {
        setLink(
          `http://localhost:5173/item/${id}${isProtected ? "?isProtected=true" : "?isProtected=false"
          }`
        );
      }


      // ⏳ ENSURE MINIMUM 2s LOADING
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 2000 - elapsed);

      setTimeout(() => {
        setLoading(false);
      }, remaining);

    } catch (err) {
      console.error(err);
      setError(err.message || "Upload failed");
      setLoading(false);
    }
  };

  return {
    mode,
    setMode,
    text,
    setText,
    file,
    setFile,
    expiry,
    setExpiry,
    password,
    setPassword,
    link,
    setLink,
    loading,
    error,
    upload,
  };
}
