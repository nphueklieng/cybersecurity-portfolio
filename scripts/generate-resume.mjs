/**
 * Minimal single-page PDF resume (no dependencies).
 * Run: node scripts/generate-resume.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, "..", "public", "resume.pdf");

function escapePdf(text) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

/** Build a content stream with Helvetica text lines. */
function buildContent(lines) {
  const parts = ["BT", "/F1 11 Tf", "14 TL", "50 750 Td"];
  let first = true;
  for (const line of lines) {
    if (!first) parts.push("T*");
    first = false;
    if (line.type === "h1") {
      parts.push("/F2 18 Tf", `(${escapePdf(line.text)}) Tj`, "/F1 11 Tf");
    } else if (line.type === "h2") {
      parts.push("0 -6 Td", "/F2 12 Tf", `(${escapePdf(line.text)}) Tj`, "/F1 11 Tf", "0 -2 Td");
    } else if (line.type === "meta") {
      parts.push("/F1 9 Tf", `(${escapePdf(line.text)}) Tj`, "/F1 11 Tf");
    } else if (line.type === "blank") {
      parts.push("0 -6 Td");
    } else {
      parts.push(`(${escapePdf(line.text)}) Tj`);
    }
  }
  parts.push("ET");
  return parts.join("\n");
}

const lines = [
  { type: "h1", text: "Duangchanok Phueklieng" },
  {
    type: "meta",
    text: "Los Angeles  |  nphueklieng@gmail.com  |  github.com/nphueklieng  |  linkedin.com/in/niva-duangchanok-phueklieng",
  },
  { type: "blank" },
  {
    type: "body",
    text: "Seeking Summer 2027 security / infrastructure internship. Builds authorization and audit systems for AI agents.",
  },
  { type: "blank" },
  { type: "h2", text: "Education" },
  {
    type: "body",
    text: "University of California, Irvine  |  B.S. Computer Science (2023-2027)  |  GPA 3.97 / 4.00",
  },
  { type: "blank" },
  { type: "h2", text: "Experience" },
  {
    type: "body",
    text: "Full Stack Web Application Developer  |  UCI Fusion ICS  |  Dec 2024-Present",
  },
  {
    type: "body",
    text: "• Mentorship/networking app with ~15 undergrad designers and developers",
  },
  {
    type: "body",
    text: "• Shipped 10+ features across React/Tailwind and Node/Express/PostgreSQL",
  },
  { type: "blank" },
  {
    type: "body",
    text: "Interactive Systems Research  |  UCI Campuswide Honors Collegium  |  Feb-Aug 2024",
  },
  {
    type: "body",
    text: "• Honors research paper + archive; UCI UROP Research Paper Award",
  },
  {
    type: "body",
    text: "• Presented to 300+ Campuswide Honors students",
  },
  { type: "blank" },
  {
    type: "body",
    text: "Programming and Robotics Tutor  |  Mark Keppel High School  |  May-Aug 2023",
  },
  {
    type: "body",
    text: "• 60+ tutoring sessions; planned 100+ lesson hours with 7+ tutors",
  },
  { type: "blank" },
  { type: "h2", text: "Selected projects" },
  {
    type: "body",
    text: "AIOS | Go/Postgres/Redis control plane: deny-by-default authorize, decision ledger, kill switch",
  },
  {
    type: "body",
    text: "AetherX | Next.js/MCP capability grants via clear(), human approval, immutable receipts",
  },
  {
    type: "body",
    text: "GurtYo | Anonymous chat with JWT refresh, presigned media, nginx rate limits/TLS",
  },
  { type: "blank" },
  { type: "h2", text: "Skills" },
  {
    type: "body",
    text: "Security: AuthZ gateways, scoped credentials/grants, audit ledgers, JWT refresh, rate limiting/TLS",
  },
  {
    type: "body",
    text: "Languages: TypeScript, Go, Python, JavaScript, SQL",
  },
  {
    type: "body",
    text: "Tools: React, Next.js, Node, Postgres, Redis, Docker, GitHub Actions",
  },
];

const content = buildContent(lines);
const contentBuf = Buffer.from(content, "utf8");

const objects = [];
objects.push("1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n");
objects.push("2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n");
objects.push(
  "3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>endobj\n",
);
objects.push(
  `4 0 obj<< /Length ${contentBuf.length} >>stream\n${content}\nendstream\nendobj\n`,
);
objects.push("5 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj\n");
objects.push("6 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>endobj\n");

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, "utf8"));
  pdf += obj;
}
const xrefStart = Buffer.byteLength(pdf, "utf8");
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += "0000000000 65535 f \n";
for (let i = 1; i <= objects.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer<< /Size ${objects.length + 1} /Root 1 0 R >>\n`;
pdf += `startxref\n${xrefStart}\n%%EOF\n`;

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, pdf);
console.log(`Wrote ${outPath}`);
