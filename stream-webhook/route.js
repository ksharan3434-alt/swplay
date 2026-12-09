import { syncByGuid } from "@/lib/bunny";

// Bunny video ka status badalne par yahan POST karta hai.
// Payload par bharosa nahi karte: sirf guid lete hain aur asli status Bunny API se dobara check karte hain.
export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  if (typeof body.VideoGuid === "string") await syncByGuid(body.VideoGuid);
  return Response.json({ ok: true });
}
