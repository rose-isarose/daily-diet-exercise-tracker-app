import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({ error: "Webhook URL not configured" }, { status: 500 });
  }

  const body = await req.json();

  const formData = new URLSearchParams({
    "field-0": body.date ?? "",
    "field-1": body.meals ?? "",
    "field-2": String(body.calories ?? ""),
    "field-3": body.exercise ?? "",
    "field-4": String(body.exerciseMinutes ?? ""),
    "field-5": body.notes ?? "",
  });

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: formData.toString(),
  });

  if (!response.ok) {
    const text = await response.text();
    return NextResponse.json({ error: text || "Submission failed" }, { status: response.status });
  }

  return NextResponse.json({ ok: true });
}
