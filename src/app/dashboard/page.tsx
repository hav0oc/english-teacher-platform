import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import {
  BookOpen,
  Play,
  CheckCircle,
  TrendingUp,
  Clock,
  ArrowRight,
  FolderOpen,
} from "lucide-react";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const categories = await prisma.category.findMany({
    include: {
      videos: {
        where: { published: true },
      },
    },
    orderBy: { order: "asc" },
  });

  const progress = await prisma.videoProgress.findMany({
    where: { userId: session.user.id },
    include: { video: true },
  });

  const totalVideos = categories.reduce((acc, cat) => acc + cat.videos.length, 0);
  const completedVideos = progress.filter((p) => p.completed).length;
  const progressPercent = totalVideos > 0 ? Math.round((completedVideos / totalVideos) * 100) : 0;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 mb-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                Ola, {session.user.name}! 👋
              </h1>
              <p className="text-blue-100 mt-1">Continue sua jornada de aprendizado</p>
            </div>
            <Link
              href="/dashboard/videos"
              className="inline-flex items-center gap-2 bg-white text-blue-700 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
            >
              <Play className="h-5 w-5" />
              Assistir Aulas
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Total de Aulas",
              value: totalVideos,
              icon: BookOpen,
              color: "blue",
            },
            {
              label: "Concluidas",
              value: completedVideos,
              icon: CheckCircle,
              color: "green",
            },
            {
              label: "Progresso",
              value: `${progressPercent}%`,
              icon: TrendingUp,
              color: "purple",
            },
            {
              label: "Categorias",
              value: categories.length,
              icon: FolderOpen,
              color: "orange",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`p-2 rounded-lg ${
                    stat.color === "blue"
                      ? "bg-blue-100 text-blue-600"
                      : stat.color === "green"
                      ? "bg-green-100 text-green-600"
                      : stat.color === "purple"
                      ? "bg-purple-100 text-purple-600"
                      : "bg-orange-100 text-orange-600"
                  }`}
                >
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-gray-900">Seu Progresso Geral</h2>
            <span className="text-sm text-gray-500">
              {completedVideos} de {totalVideos} aulas
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-4">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-4 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Categorias de Aulas</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category) => {
              const categoryCompleted = progress.filter(
                (p) =>
                  p.completed &&
                  category.videos.some((v) => v.id === p.videoId)
              ).length;
              const categoryTotal = category.videos.length;
              const catPercent =
                categoryTotal > 0
                  ? Math.round((categoryCompleted / categoryTotal) * 100)
                  : 0;

              return (
                <Link
                  key={category.id}
                  href={`/dashboard/videos?category=${category.slug}`}
                  className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-blue-100 p-3 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors text-blue-600">
                      <FolderOpen className="h-6 w-6" />
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{category.name}</h3>
                  {category.description && (
                    <p className="text-sm text-gray-500 mb-3">{category.description}</p>
                  )}
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <Clock className="h-4 w-4" />
                    <span>
                      {categoryTotal} aula{categoryTotal !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all"
                      style={{ width: `${catPercent}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    {categoryCompleted}/{categoryTotal} concluidas
                  </p>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Progress */}
        {progress.length > 0 && (
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Aulas Recentes</h2>
            <div className="space-y-3">
              {progress.slice(-5).reverse().map((p) => (
                <Link
                  key={p.id}
                  href={`/dashboard/videos/${p.videoId}`}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div
                    className={`p-2 rounded-lg ${
                      p.completed
                        ? "bg-green-100 text-green-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {p.completed ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      <Play className="h-5 w-5" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{p.video.title}</p>
                    <p className="text-sm text-gray-500">
                      {p.completed ? "Concluida" : "Em progresso"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
