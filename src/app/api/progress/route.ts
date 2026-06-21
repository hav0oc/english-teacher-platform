import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Nao autorizado" }, { status: 401 });
    }

    const progress = await prisma.videoProgress.findMany({
      where: { userId: session.user.id },
      include: { video: true },
    });

    return NextResponse.json(progress);
  } catch {
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Nao autorizado" }, { status: 401 });
    }

    const { videoId, completed } = await request.json();

    const progress = await prisma.videoProgress.upsert({
      where: {
        userId_videoId: {
          userId: session.user.id,
          videoId,
        },
      },
      update: { completed },
      create: {
        userId: session.user.id,
        videoId,
        completed,
      },
    });

    return NextResponse.json(progress);
  } catch {
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
