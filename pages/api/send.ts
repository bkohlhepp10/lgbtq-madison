import type { NextApiRequest, NextApiResponse } from "next";

// Sends suggestions and feedback to the Google Sheet through SheetDB.
// Set SHEETDB_URL in Vercel (Settings > Environment Variables) to use a new
// address without putting it in the code.
const SHEET = process.env.SHEETDB_URL || "https://sheetdb.io/api/v1/hxnput4tudoi8";

const clean = (v: unknown, max: number) => {
  const s = typeof v === "string" ? v.trim().slice(0, max) : "";
  // Stops a spreadsheet from running text that looks like a formula.
  return /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false });
  }
  const b = (req.body && typeof req.body === "object" ? req.body : {}) as Record<string, unknown>;

  // Hidden field that only bots fill in. Say ok, save nothing.
  if (b.website) return res.status(200).json({ ok: true });

  let row: Record<string, string>;
  if (b.type === "feedback") {
    if (b.answer !== "yes" && b.answer !== "no") return res.status(400).json({ ok: false });
    row = {
      Name: "Page feedback",
      Category: "Feedback",
      Description: b.answer === "yes" ? "Helped" : "Did not help",
      Link: clean(b.page, 120),
      Reason: new Date().toISOString().slice(0, 10),
    };
  } else {
    row = {
      Name: clean(b.name, 120),
      Category: clean(b.category, 60),
      Description: clean(b.description, 1000),
      Link: clean(b.link, 400),
      Reason: clean(b.reason, 1000),
    };
    if (!row.Name || !row.Reason) return res.status(400).json({ ok: false });
  }

  try {
    const r = await fetch(SHEET, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: row }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) {
      console.error("SheetDB refused the row:", r.status, (await r.text()).slice(0, 200));
      return res.status(502).json({ ok: false });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("SheetDB could not be reached:", e);
    return res.status(502).json({ ok: false });
  }
}
