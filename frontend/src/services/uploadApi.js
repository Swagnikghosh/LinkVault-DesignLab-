const BASE_URL = import.meta.env.VITE_BACK_END_URL;

/* ─────────────────────────────
   Upload TEXT
   ───────────────────────────── */
export async function uploadText(text, expiresAt, password, viewOnce, maxViews) {
  const body = {
    item: text,
    expiresAt,
  };

  if (password) body.password = password;

  if (viewOnce) {
    body.maxViews = 1;
  } else if (maxViews) {
    body.maxViews = Number(maxViews);
  }

  const res = await fetch(`${BASE_URL}/api/v1/item/plainText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const responseText = await res.text();

  if (!res.ok) {
    throw new Error(responseText || "Text upload failed");
  }

  return responseText ? JSON.parse(responseText) : null;
}

/* ─────────────────────────────
   Upload FILE
   ───────────────────────────── */
export async function uploadFile(file, expiresAt, password, viewOnce, maxViews) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("expiresAt", new Date(expiresAt).toISOString());

  if (password) formData.append("password", password);

  if (viewOnce) {
    formData.append("maxViews", "1");
  } else if (maxViews) {
    formData.append("maxViews", String(Number(maxViews)));
  }

  const res = await fetch(`${BASE_URL}/api/v1/item/file`, {
    method: "POST",
    body: formData,
  });

  const responseText = await res.text();

  if (!res.ok) {
    throw new Error(responseText || "File upload failed");
  }

  return responseText ? JSON.parse(responseText) : null;
}
