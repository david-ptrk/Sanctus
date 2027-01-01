import { createHash, randomBytes } from "node:crypto";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { db } from "@/db";
import { sessions } from "@/db/schema";

const COOKIE = "sanctus_admin";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days, in seconds

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export async function createSession() {
    const token = randomBytes(32).toString("base64url");
    await db.insert(sessions).values({
        tokenHash: hashToken(token),
        expiresAt: new Date(Date.now() + MAX_AGE * 1000),
    });
    
    (await cookies()).set(COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: MAX_AGE,
    });
}

// Call this in every admin page and every admin action.
export async function requireAdmin() {
    const token = (await cookies()).get(COOKIE)?.value;
    if (token) {
        const [session] = await db.select().from(sessions).where(eq(sessions.tokenHash, hashToken(token)));
        if (session && session.expiresAt > new Date()) return;
    }
    redirect("/admin/login");
}

export async function destroySession() {
    const store = await cookies();
    const token = store.get(COOKIE)?.value;
    if (token) await db.delete(sessions).where(eq(sessions.tokenHash, hashToken(token)));
    store.delete(COOKIE);
}
