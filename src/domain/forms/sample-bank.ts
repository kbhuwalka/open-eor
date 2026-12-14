// Synthetic, checksum-valid routing for demos and tests. The leading digits
// contribute 3 + 7 to the ABA checksum, so all remaining digits can be zero.
export const SAMPLE_ROUTING = "11".padEnd(9, "0")
