export async function submitContact(payload) {
  const apiUrl = import.meta.env.VITE_CONTACT_API_URL;
  const apiKey = import.meta.env.VITE_CONTACT_API_KEY;

  if (!apiUrl) {
    return { ok: true, mode: "local" };
  }

  const headers = { "Content-Type": "application/json" };
  if (apiKey) {
    headers["x-api-key"] = apiKey;
  }

  const response = await fetch(apiUrl, {
    method: "POST",
    headers,
    body: JSON.stringify(payload)
  });

  return { ok: response.ok, mode: "api", status: response.status };
}
