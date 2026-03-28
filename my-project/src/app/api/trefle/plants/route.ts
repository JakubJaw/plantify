import { NextRequest, NextResponse } from "next/server";

const TREFLE_BASE = "https://trefle.io/api/v1";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q");
  const page = searchParams.get("page") || "1";
  const token = process.env.TREFLE_API_KEY;

  const endpoint = q
    ? `${TREFLE_BASE}/plants/search?q=${encodeURIComponent(q)}&page=${page}&token=${token}`
    : `${TREFLE_BASE}/plants?page=${page}&token=${token}`;

  try {
    const res = await fetch(endpoint, { next: { revalidate: 3600 } });
    if (!res.ok) {
      return NextResponse.json({ error: "Trefle API error" }, { status: res.status });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Failed to fetch plants" }, { status: 500 });
  }
}
