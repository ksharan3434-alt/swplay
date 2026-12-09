"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import * as tus from "tus-js-client";

const MAX = 10 * 1024 ** 3;
const CHUNK = 50 * 1024 * 1024; // 50 MB ke tukde, Bunny unhe ek video me jod deta hai
const mb = (n) => `${(n / 1048576).toFixed(0)} MB`;

export default function UploadForm({ categories }) {
  const router = useRouter();
  const [err, setErr] = useState("");
  const [prog, setProg] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setErr("");
    const fd = new FormData(e.currentTarget);
    const file = fd.get("file");
    if (!file || !file.size) return setErr("Video file chuno.");
    if (file.size > MAX) return setErr("Video 10 GB se chhoti honi chahiye.");
    setProg({ sent: 0, total: file.size });
    const res = await fetch("/api/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: fd.get("title"), description: fd.get("description"), category: fd.get("category") })
    });
    if (res.status === 401) return router.push("/login");
    if (!res.ok) { setProg(null); return setErr("Upload shuru nahi ho paya. .env me Bunny keys check karo."); }
    const c = await res.json();
    new tus.Upload(file, {
      endpoint: "https://video.bunnycdn.com/tusupload",
      chunkSize: CHUNK,
      retryDelays: [0, 3000, 5000, 10000, 20000, 60000],
      storeFingerprintForResuming: false,
      headers: {
        AuthorizationSignature: c.signature,
        AuthorizationExpire: String(c.expirationTime),
        VideoId: c.bunnyId,
        LibraryId: String(c.libraryId)
      },
      metadata: { filetype: file.type, title: fd.get("title") },
      onProgress: (sent, total) => setProg({ sent, total }),
      onSuccess: () => router.push(`/watch/${c.videoId}`),
      onError: () => { setProg(null); setErr("Upload fail ho gaya. Internet check karke dobara try karo."); }
    }).start();
  }

  const busy = prog !== null;
  const pct = busy ? Math.round((prog.sent / prog.total) * 100) : 0;
  return (
    <form onSubmit={submit} className="auth wide">
      <h1>Video upload karo</h1>
      <input name="title" placeholder="Title" required maxLength={120} disabled={busy} />
      <textarea name="description" placeholder="Description" rows={4} maxLength={5000} disabled={busy} />
      <select name="category" disabled={busy}>{categories.map((c) => <option key={c}>{c}</option>)}</select>
      <input name="file" type="file" accept="video/*" disabled={busy} />
      {busy && (<>
        <div className="bar" role="progressbar" aria-valuenow={pct}><i style={{ width: `${pct}%` }} /></div>
        <p className="muted">{mb(prog.sent)} / {mb(prog.total)}. Upload hone tak ye tab band mat karna.</p>
      </>)}
      {err && <p className="err" role="alert">{err}</p>}
      <button className="pill dark big" disabled={busy}>{busy ? `Uploading ${pct}%` : "Upload"}</button>
    </form>
  );
}
