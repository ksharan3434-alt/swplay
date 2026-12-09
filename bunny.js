import crypto from "crypto";
import { db } from "@/lib/db";
import { DEMO } from "@/lib/demo";

const lib = () => process.env.BUNNY_LIBRARY_ID;
const key = () => process.env.BUNNY_API_KEY;
const api = () => `https://video.bunnycdn.com/library/${lib()}/videos`;
const host = () => `https://${process.env.BUNNY_CDN_HOSTNAME}`;

const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
const SAMPLE = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
export const hlsUrl = (guid) => (DEMO ? SAMPLE : `${host()}/${guid}/playlist.m3u8`);
export const thumbUrl = (guid) => (DEMO ? BLANK : `${host()}/${guid}/thumbnail.jpg`);

// Bunny me khaali video object banata hai, uska guid milta hai.
export async function createVideo(title) {
  const r = await fetch(api(), {
    method: "POST",
    headers: { AccessKey: key(), "Content-Type": "application/json", accept: "application/json" },
    body: JSON.stringify({ title })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.guid) throw new Error("Bunny createVideo fail");
  return j.guid;
}

// Browser seedha Bunny ko TUS se upload karega, uske liye signature (6 ghante valid).
export function signUpload(guid) {
  const expirationTime = Math.floor(Date.now() / 1000) + 6 * 3600;
  const signature = crypto.createHash("sha256").update(`${lib()}${key()}${expirationTime}${guid}`).digest("hex");
  return { libraryId: lib(), expirationTime, signature };
}

const authorSel = { select: { id: true, name: true, handle: true } };

// Processing wali video ka asli status Bunny API se leke DB update karta hai.
// Bunny status: 0 Created, 1 Uploaded, 2 Processing, 3 Transcoding, 4 Finished, 5 Error, 6 UploadFailed
export async function syncVideo(v) {
  if (v.status !== "PROCESSING") return v;
  try {
    const r = await fetch(`${api()}/${v.guid}`, { headers: { AccessKey: key() }, cache: "no-store" });
    if (!r.ok) return v;
    const j = await r.json();
    const status = j.status === 4 ? "READY" : j.status === 5 || j.status === 6 ? "FAILED" : "PROCESSING";
    if (status !== "PROCESSING") {
      return await db.video.update({ where: { id: v.id }, data: { status, duration: Math.round(j.length || 0) }, include: { author: authorSel } });
    }
  } catch {}
  return v;
}

export async function syncByGuid(guid) {
  const v = await db.video.findUnique({ where: { guid }, include: { author: authorSel } });
  if (v) await syncVideo(v);
}
