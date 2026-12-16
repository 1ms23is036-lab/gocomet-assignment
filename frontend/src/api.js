const BASE = "http://localhost:8000/api";

export async function api(path, body) {
  const res = await fetch(BASE + path, body && {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(JSON.stringify(data));
  return data;
}