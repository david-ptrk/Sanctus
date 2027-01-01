"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { verifyPassword } from "@/lib/password";
import { allowAttempt, clearAttempts } from "@/lib/rate-limit";
import { createSession, destroySession } from "@/lib/session";

export type LoginState = { error: string };

export async function login(_state: LoginState, formData: FormData): Promise<LoginState> {
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
    if (!(await allowAttempt(ip))) {
        return { error: "Too many attempts. Try again in 15 minutes." };
    }
    
    const password = formData.get("password");
    const stored = process.env.ADMIN_PASSWORD_HASH ?? "";
    if (typeof password !== "string" || password.length > 200 || !verifyPassword(password, stored)) {
        return { error: "Wrong password." };
    }
    
    await clearAttempts(ip);
    await createSession();
    redirect("/admin");
}

export async function logout() {
    await destroySession();
    redirect("/admin/login");
}
