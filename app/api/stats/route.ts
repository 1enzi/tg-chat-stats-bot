import { NextRequest, NextResponse } from "next/server";
import { getStatsForUser } from "@/src/modules/stats/stats-service";

export async function GET(request: NextRequest) {
  const userIdParam = request.nextUrl.searchParams.get("userId");
  const userId = Number(userIdParam);

  if (!userIdParam || Number.isNaN(userId) || userId <= 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Некорректный userId",
      },
      { status: 400 },
    );
  }

  const stats = await getStatsForUser(userId);

  return NextResponse.json({
    ok: true,
    stats,
  });
}
