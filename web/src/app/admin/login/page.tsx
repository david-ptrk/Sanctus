"use client";

import { useActionState } from "react";

import { login } from "../actions";

export default function LoginPage() {
    const [state, action, pending] = useActionState(login, { error: "" });
    
    return (
        <main className="mx-auto mt-24 max-w-sm p-6">
            <h1 className="mb-6 text-2xl font-semibold">Sanctus admin</h1>
            <form action={action} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1">
                    Password
                <input name="password" type="password" required className="rounded-lg border p-2" />
                </label>
                {state.error && <p role="alert" className="text-red-600">{state.error}</p>}
                <button disabled={pending} className="rounded-lg bg-blue-600 p-2 text-white disabled:opacity-50">
                    {pending ? "Signing in..." : "Sign in"}
                </button>
            </form>
        </main>
    );
}
