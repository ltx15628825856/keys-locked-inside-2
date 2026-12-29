// keys locked inside, written after the contest opened
import { mkdirSync, writeFileSync } from "node:fs";
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
const apology = "Sorry, we panicked when you grabbed the grocery bags, hid behind the latch, and now we're too embarrassed to come out until you apologize to the spare key first.";
writeFileSync(`${destination}/entry.txt`, apology + "\n", "utf8");
