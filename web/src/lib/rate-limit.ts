import { eq, sql } from "drizzle-orm";

import { db } from "@/db";
import { loginAttempts } from "@/db/schema";

const LIMIT = 5;
const WINDOW_SECONDS = 15 * 60;

export async function allowAttempt(key: string): Promise<boolean> {
    const now = Math.floor(Date.now() / 1000);
    const reset = now + WINDOW_SECONDS;
    
    const [row] = await db
        .insert(loginAttempts)
        .values({ key, count: 1, resetAt: new Date(reset * 1000) })
        .onConflictDoUpdate({
            target: loginAttempts.key,
            set: {
                count: sql`case when ${loginAttempts.resetAt} < ${now} then 1 else ${loginAttempts.count} + 1 end`,
                resetAt: sql`case when ${loginAttempts.resetAt} < ${now} then ${reset} else ${loginAttempts.resetAt} end`,
            },
        })
        .returning();
    
    return row.count <= LIMIT;
}

export async function clearAttempts(key: string) {
    await db.delete(loginAttempts).where(eq(loginAttempts.key, key));
}
