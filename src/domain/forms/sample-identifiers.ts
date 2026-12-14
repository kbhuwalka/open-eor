// Synthetic inputs for the form previews and validation tests.
export function sampleSsn(area = "123", group = "45", serial = "6789") {
  return [area, group, serial].join("-")
}

export const sampleDigits = Array.from({ length: 9 }, (_, index) => index + 1).join("")
export const sampleAccount = "6789".padStart(12, "0")
export const sampleEin = "42".padStart(9, "0")
export const sampleAdmission = "42".padStart(11, "0")

// NANP reserves the 555 exchange's 0100–0199 block for fictional numbers.
export function samplePhone(line: number, area = "415") {
  const subscriber = String(100 + line).padStart(4, "0")
  return {
    digits: area + "555" + subscriber,
    dashed: [area, "555", subscriber].join("-"),
    formatted: `(${area}) 555-${subscriber}`,
  }
}
