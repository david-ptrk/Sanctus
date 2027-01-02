const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export async function apiGet<T>(path: string): Promise<T> {
    if (!BASE_URL) throw new Error("EXPO_PUBLIC_API_URL is not set");
    
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
        const response = await fetch(`${BASE_URL}${path}`, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        return (await response.json()) as T;
    } finally {
        clearTimeout(timer);
    }
}
