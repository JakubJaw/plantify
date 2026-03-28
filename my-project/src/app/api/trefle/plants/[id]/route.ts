import { NextRequest, NextResponse } from "next/server";

const TREFLE_BASE = "https://trefle.io/api/v1";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const token = process.env.TREFLE_API_KEY;

  try {
    const res = await fetch(`${TREFLE_BASE}/plants/${id}?token=${token}`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) {
      return NextResponse.json({ error: "Plant not found" }, { status: res.status });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Failed to fetch plant" }, { status: 500 });
  }
}
