const BASE_URL = `${import.meta.env.VITE_BACK_END_URL}`;

/* ─────────────────────────────
   Upload TEXT
   ───────────────────────────── */
export async function uploadText(text, expiresAt, password, viewOnce, maxViews) {
  const body = {
    item: text,
    expiresAt, // already ISO from caller
  };

  // ✅ include password only if provided
  if (password) {
    body.password = password;
  }
  if (viewOnce) {
    body.maxViews = 1;
  }
  else if (maxViews) {
    body.maxViews = maxViews;
  }

  const res = await fetch(`${BASE_URL}/api/v1/item/plainText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error("Text upload failed");
  return res.json();
}

/* ─────────────────────────────
   Upload FILE
   ───────────────────────────── */
export async function uploadFile(file, expiresAt, password, viewOnce, maxViews) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("expiresAt", new Date(expiresAt).toISOString());

  // ✅ include password only if provided
  if (password) {
    formData.append("password", password);
  }
  if (viewOnce) {
    formData.append("maxViews", 1);
  }
  else if (maxViews) {
    formData.append("maxViews", maxViews);
  }

  const res = await fetch(`${BASE_URL}/api/v1/item/file`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("Upload failed");
  return res.json();
}
