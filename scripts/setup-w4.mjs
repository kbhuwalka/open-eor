import { createHash } from "node:crypto"
import { existsSync } from "node:fs"
import { readFile, writeFile } from "node:fs/promises"

const file = new URL("../assets/forms/fw4.pdf", import.meta.url)
const edition2026 = "92444d8856ce55d9e25dca8b6d1420634fc68b11e1ab1f760916ea29ddd312b2"

async function download() {
  const response = await fetch("https://www.irs.gov/pub/irs-pdf/fw4.pdf", {
    signal: AbortSignal.timeout(30000),
  })
  if (!response.ok) throw new Error(`IRS W-4 download failed (HTTP ${response.status})`)
  return Buffer.from(await response.arrayBuffer())
}

const cached = existsSync(file)
const pdf = cached ? await readFile(file) : await download()
if (createHash("sha256").update(pdf).digest("hex") !== edition2026) {
  throw new Error("Unexpected W-4 edition. See assets/forms/README.md before updating the form.")
}
if (!cached) await writeFile(file, pdf, { flag: "wx" })
