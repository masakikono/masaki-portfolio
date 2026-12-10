import { NextResponse } from "next/server";

const MAX_BODY_BYTES = 32 * 1024;
const UPSTREAM_TIMEOUT_MS = 8000;
const fail = (status: number) => NextResponse.json({ success: false }, { status });

export async function POST(request: Request) {
  try {
    // Origin is a browser-side CSRF safeguard, not bot authentication.
    const origin = request.headers.get("origin");
    if (origin !== (process.env.CONTACT_ALLOWED_ORIGIN || "https://masaki-portfolio.vercel.app")) return fail(403);
    if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") return fail(415);
    const length = request.headers.get("content-length");
    if (length !== null && (!/^\d+$/.test(length) || Number(length) > MAX_BODY_BYTES)) return fail(413);
    if (!request.body) return fail(400);
    const reader = request.body.getReader();
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let bytes = 0;
    let raw = "";
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > MAX_BODY_BYTES) {
          void reader.cancel().catch(() => {});
          return fail(413);
        }
        raw += decoder.decode(value, { stream: true });
      }
      raw += decoder.decode();
    } catch { return fail(400); }
    finally { reader.releaseLock(); }
    let data;
    try { data = JSON.parse(raw); } catch { return fail(400); }
    if (!data || typeof data !== "object" || Array.isArray(data) || data.botcheck) return fail(400);
    const { name, email, subject, message } = data;
    if (![name, email, subject, message].every(v => typeof v === "string" && v.trim()) || name.length > 100 || email.length > 254 || subject.length > 200 || message.length > 5000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400);
    const accessKey = process.env.WEB3FORMS_KEY?.trim();
    if (!accessKey) return fail(503);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: accessKey, name, email, subject, message }),
        signal: controller.signal,
        redirect: "error",
      });
      const result = await response.json();
      const success = response.ok && result.success === true;
      return NextResponse.json({ success }, { status: success ? 200 : 502 });
    } catch { return fail(controller.signal.aborted ? 504 : 502); }
    finally { clearTimeout(timer); }
  } catch { return fail(500); }
}
