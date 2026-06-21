import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Nao autorizado" }, { status: 401 });
    }

    const videos = await prisma.video.findMany({
      include: { category: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(videos);
  } catch {
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Nao autorizado" }, { status: 401 });
    }

    const data = await request.json();
    const video = await prisma.video.create({ data });

    return NextResponse.json(video, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Erro ao criar video" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Nao autorizado" }, { status: 401 });
    }

    const { id, ...data } = await request.json();
    const video = await prisma.video.update({ where: { id }, data });

    return NextResponse.json(video);
  } catch {
    return NextResponse.json(
      { error: "Erro ao atualizar video" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Nao autorizado" }, { status: 401 });
    }

    const { id } = await request.json();
    await prisma.video.delete({ where: { id } });

    return NextResponse.json({ message: "Video deletado" });
  } catch {
    return NextResponse.json(
      { error: "Erro ao deletar video" },
      { status: 500 }
    );
  }
}
