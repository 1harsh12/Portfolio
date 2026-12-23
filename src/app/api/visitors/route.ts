import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

// File-backed storage works locally and on persistent Node servers (VPS, Docker, etc.).
// For serverless hosts (e.g., Vercel), replace readCount/incrementCount with a database
// or KV store such as Upstash Redis, Supabase, or Postgres.
const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "visitors.json");
const TEMP_FILE = path.join(DATA_DIR, "visitors.json.tmp");

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

let writeQueue: Promise<unknown> = Promise.resolve();

async function readCount(): Promise<number> {
  try {
    const raw = await readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as { count?: unknown };
    return typeof parsed.count === "number" && Number.isInteger(parsed.count) && parsed.count >= 0
      ? parsed.count
      : 0;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return 0;
    }
    throw error;
  }
}

async function persistCount(count: number): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(TEMP_FILE, `${JSON.stringify({ count })}\n`, "utf8");
  await rename(TEMP_FILE, DATA_FILE);
}

function incrementCount(): Promise<number> {
  const next = writeQueue.then(async () => {
    const current = await readCount();
    const updated = current + 1;
    await persistCount(updated);
    return updated;
  });
  writeQueue = next.catch(() => undefined);
  return next;
}

export async function GET() {
  try {
    const count = await readCount();
    return Response.json({ count }, { headers: NO_STORE_HEADERS });
  } catch {
    return Response.json(
      { error: "Visitor storage unavailable" },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }
}

export async function POST() {
  try {
    const count = await incrementCount();
    return Response.json({ count }, { headers: NO_STORE_HEADERS });
  } catch {
    return Response.json(
      { error: "Visitor storage unavailable" },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }
}
