import { NextResponse } from "next/server";
import { appendReportRow } from "@/lib/googleSheets";
import { formDataToRow } from "@/lib/sheetColumns";

export const runtime = "nodejs";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "Missing form data." }, { status: 400 });
  }
  if (!body.clientName || !body.reportDate) {
    return NextResponse.json(
      { ok: false, error: "กรุณากรอกชื่อลูกค้าและวันที่ให้บริการ" },
      { status: 400 }
    );
  }

  const reportId = crypto.randomUUID();
  const submittedAt = new Date().toISOString();

  try {
    const row = formDataToRow(reportId, submittedAt, body);
    await appendReportRow(row);
  } catch (err) {
    console.error("Failed to append report row to Google Sheets:", err);
    return NextResponse.json(
      { ok: false, error: "บันทึกข้อมูลไปยัง Google Sheet ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง" },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, reportId, submittedAt });
}
