import { randomBytes } from "node:crypto"
import { linkSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs"
import path from "node:path"

// Share local defaults across Next.js, seed scripts and Playwright without
// committing a reusable credential. Publish only a completely written key.
export function localKey(purpose: "session" | "data"): string {
  const dir = path.join(process.cwd(), ".local-keys")
  const file = path.join(dir, purpose)
  try {
    return readFileSync(file, "utf8")
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error
  }

  mkdirSync(dir, { recursive: true, mode: 0o700 })
  const temp = file + "." + randomBytes(8).toString("hex")
  writeFileSync(temp, randomBytes(32).toString("hex"), { flag: "wx", mode: 0o600 })
  try {
    linkSync(temp, file)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error
  } finally {
    unlinkSync(temp)
  }
  return readFileSync(file, "utf8")
}
