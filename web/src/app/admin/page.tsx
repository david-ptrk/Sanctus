import { requireAdmin } from "@/lib/session";

import { logout } from "./actions";

export default async function AdminPage() {
    await requireAdmin();
    
    return (
        <main className="mx-auto max-w-2xl p-6">
            <h1 className="mb-4 text-2xl font-semibold">Sanctus admin</h1>
            <p className="mb-6">You are signed in. The description editor comes next.</p>
            <form action={logout}>
                <button className="rounded-lg border px-4 py-2">Sign out</button>
            </form>
        </main>
    );
}
