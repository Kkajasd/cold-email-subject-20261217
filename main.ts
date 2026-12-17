// The Cold-Email Subject Line Formula — make.fun entry.
// Brief: one reusable fill-in subject-line formula + one filled example,
// under 40 words total; judged on practicality, specificity, reusability,
// and craft (the example must follow the formula exactly).
//
// Candidates considered:
//  A. "[Name], your [asset] is leaking [number] [unit] — want the fix?"
//     / "Maya, your pricing page is leaking 18 demos a month — want the fix?"
//     Loss aversion is vivid, but an unverifiable leak claim can read as spam.
//  B. "[Name], [peer] cut [pain] [number] — want their [time] playbook?"
//     / "Maya, Notion cut demo no-shows 31% — want their 2-minute playbook?"
//     Peer proof + a number + a tiny ask; textbook, but "playbook" is generic.
//  C. "[Name], [peer] got [result] without [pain] — want the [time] breakdown?"
//     / "Maya, Ramp got 41% more demos without extra headcount — want the
//     2-minute breakdown?" Result plus the avoided cost is more specific.
import { mkdirSync, writeFileSync } from "node:fs";

// Revision: candidate C wins — a named peer and a measured result earn the
// open, "without [pain]" names the cost the recipient fears, and the
// two-minute breakdown is a yes a busy stranger can afford. Five obvious
// slots refill for any recipient, offer, or sender, and the example follows
// the formula word for word.
const text =
  "Formula: [Name], [peer] got [result] without [pain] — want the [time] breakdown? " +
  "Example: Maya, Gong got 41% more demos without extra headcount — want the 2-minute breakdown?";

if (text.length < 1 || text.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${text.length}`);
}
if (text.trim().split(/\s+/).length >= 40) {
  throw new Error("entry must be under 40 words");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
