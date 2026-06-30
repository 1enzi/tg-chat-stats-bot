import { NextRequest, NextResponse } from "next/server";
import { refreshStatsForUser } from "@/src/modules/stats/stats-service";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const userId = Number(body?.userId);

  if (!body || Number.isNaN(userId) || userId <= 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Некорректный userId",
      },
      { status: 400 },
    );
  }

  const stats = await refreshStatsForUser(userId);

  return NextResponse.json({
    ok: true,
    stats,
  });
}
