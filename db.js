import { PrismaClient } from "@prisma/client";
import { DEMO, demoDb } from "@/lib/demo";

const g = globalThis;
export const db = DEMO ? demoDb : g.__db || new PrismaClient();
if (!DEMO && process.env.NODE_ENV !== "production") g.__db = db;
