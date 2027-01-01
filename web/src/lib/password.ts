import { scryptSync, timingSafeEqual } from "node:crypto";

// Stored format: scrypt:<salt hex>:<hash hex>
export function verifyPassword(password: string, stored: string): boolean {
    const [scheme, salt, hash] = stored.split(":");
    if (scheme !== "scrypt" || !salt || !hash) return false;
    
    const expected = Buffer.from(hash, "hex");
    if (expected.length !== 64) return false;
    
    const actual = scryptSync(password, Buffer.from(salt, "hex"), 64);
    return timingSafeEqual(actual, expected);
}
