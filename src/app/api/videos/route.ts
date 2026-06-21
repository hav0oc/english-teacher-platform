import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("categoryId");
    const level = searchParams.get("level");

    const where: Record<string, unknown> = { published: true };
    if (categoryId) where.categoryId = categoryId;
    if (level) where.level = level;

    const videos = await prisma.video.findMany({
      where,
      include: { category: true },
      orderBy: { order: "asc" },
    });

    return NextResponse.json(videos);
  } catch {
    return NextResponse.json(
      { error: "Erro ao buscar videos" },
      { status: 500 }
    );
  }
}
