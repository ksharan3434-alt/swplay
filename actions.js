"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { AuthError } from "next-auth";
import bcrypt from "bcryptjs";
import { auth, signIn, signOut } from "@/auth";
import { db } from "@/lib/db";
import { DEMO } from "@/lib/demo";
const DEMO_MSG = "Demo mode hai: database connect nahi hai, isliye login abhi band hai.";

async function requireUser() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  return s.user.id;
}

export async function login(_, fd) {
  if (DEMO) return { error: DEMO_MSG };
  try {
    await signIn("credentials", { email: fd.get("email"), password: fd.get("password"), redirectTo: "/" });
  } catch (e) {
    if (e instanceof AuthError) return { error: "Email ya password galat hai." };
    throw e; // success par redirect yahi se hota hai
  }
}

export async function register(_, fd) {
  if (DEMO) return { error: DEMO_MSG };
  const name = String(fd.get("name") || "").trim();
  const email = String(fd.get("email") || "").toLowerCase().trim();
  const password = String(fd.get("password") || "");
  if (name.length < 2) return { error: "Naam kam se kam 2 akshar ka rakho." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Sahi email dalo." };
  if (password.length < 8) return { error: "Password kam se kam 8 akshar ka hona chahiye." };
  if (await db.user.findUnique({ where: { email } })) return { error: "Ye email pehle se registered hai." };
  const base = name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 20) || "user";
  let handle = base;
  while (await db.user.findUnique({ where: { handle } })) handle = base + Math.floor(1000 + Math.random() * 9000);
  await db.user.create({ data: { name, email, handle, passwordHash: await bcrypt.hash(password, 10) } });
  await signIn("credentials", { email, password, redirectTo: "/" });
}

export async function logout() { await signOut({ redirectTo: "/" }); }

export async function toggleLike(videoId, value) {
  const userId = await requireUser();
  const key = { userId_videoId: { userId, videoId } };
  const ex = await db.reaction.findUnique({ where: key });
  if (ex && ex.value === value) await db.reaction.delete({ where: key });
  else await db.reaction.upsert({ where: key, update: { value }, create: { userId, videoId, value } });
  revalidatePath(`/watch/${videoId}`);
}

export async function toggleSubscribe(channelId, path) {
  const subscriberId = await requireUser();
  if (subscriberId === channelId) return;
  const key = { subscriberId_channelId: { subscriberId, channelId } };
  if (await db.subscription.findUnique({ where: key })) await db.subscription.delete({ where: key });
  else await db.subscription.create({ data: { subscriberId, channelId } });
  revalidatePath(path);
}

export async function addComment(fd) {
  const authorId = await requireUser();
  const text = String(fd.get("text") || "").trim().slice(0, 1000);
  const videoId = String(fd.get("videoId"));
  const parentId = fd.get("parentId") ? String(fd.get("parentId")) : null;
  if (!text) return;
  await db.comment.create({ data: { text, videoId, authorId, parentId } });
  revalidatePath(`/watch/${videoId}`);
}

