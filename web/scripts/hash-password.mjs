import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline";
import { Writable } from "node:stream";

let hidden = false;
const output = new Writable({
    write(chunk, _encoding, done) {
        if (!hidden) process.stdout.write(chunk);
        done();
    },
});

const rl = createInterface({ input: process.stdin, output, terminal: true });

rl.question("New admin password (12+ characters): ", (password) => {
    rl.close();
    process.stdout.write("\n");
    if (password.length < 12) {
        console.error("Too short. Run the script again.");
        process.exit(1);
    }
    const salt = randomBytes(16);
    const hash = scryptSync(password, salt, 64);
    console.log(`ADMIN_PASSWORD_HASH=scrypt:${salt.toString("hex")}:${hash.toString("hex")}`);
});

hidden = true; // don't echo what you type
