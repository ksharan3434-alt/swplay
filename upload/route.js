import { auth } from "@/auth";
import { db } from "@/lib/db";
import { categories } from "@/lib/static";
import { createVideo, signUpload } from "@/lib/bunny";

// Upload shuru karne se pehle: Bunny me video banata hai, DB row banata hai,
// aur browser ko TUS upload ke liye signature deta hai. File server se nahi guzarti.
export async function POST(req) {
  const s = await auth();
  if (!s?.user?.id) return new Response("Login karo", { status: 401 });
  const b = await req.json().catch(() => ({}));
  const title = String(b.title || "").trim().slice(0, 120);
  if (!title) return new Response("Title zaruri hai", { status: 400 });
  try {
    const guid = await createVideo(title);
    const v = await db.video.create({
      data: {
        title, guid, authorId: s.user.id,
        description: String(b.description || "").slice(0, 5000),
        category: categories.includes(b.category) ? b.category : "Physics"
      }
    });
    return Response.json({ videoId: v.id, bunnyId: guid, ...signUpload(guid) });
  } catch {
    return new Response("Bunny error", { status: 502 });
  }
}
