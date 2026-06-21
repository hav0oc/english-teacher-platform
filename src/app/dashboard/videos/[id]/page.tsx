"use client";

import { useEffect, useState, use } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  BookOpen,
  ChevronRight,
} from "lucide-react";

interface Video {
  id: string;
  title: string;
  description: string | null;
  url: string;
  duration: string | null;
  level: string;
  category: {
    id: string;
    name: string;
    slug: string;
  };
}

export default function VideoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: session, status } = useSession();
  const router = useRouter();
  const [video, setVideo] = useState<Video | null>(null);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [relatedVideos, setRelatedVideos] = useState<Video[]>([]);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  useEffect(() => {
    const fetchData = async () => {
      const videosRes = await fetch("/api/videos");
      const allVideos: Video[] = await videosRes.json();
      const currentVideo = allVideos.find((v) => v.id === id);

      if (!currentVideo) {
        router.push("/dashboard/videos");
        return;
      }

      setVideo(currentVideo);
      setRelatedVideos(
        allVideos
          .filter((v) => v.category.id === currentVideo.category.id && v.id !== id)
          .slice(0, 5)
      );

      const progressRes = await fetch("/api/progress");
      const progress = await progressRes.json();
      const videoProgress = progress.find(
        (p: { videoId: string; completed: boolean }) => p.videoId === id
      );
      setCompleted(videoProgress?.completed || false);
      setLoading(false);
    };

    if (session) fetchData();
  }, [session, id, router]);

  const toggleComplete = async () => {
    const newCompleted = !completed;
    setCompleted(newCompleted);

    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ videoId: id, completed: newCompleted }),
    });
  };

  const getEmbedUrl = (url: string) => {
    const youtubeMatch = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    if (youtubeMatch) {
      return `https://www.youtube.com/embed/${youtubeMatch[1]}`;
    }
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
    }
    return url;
  };

  const levelLabels: Record<string, string> = {
    beginner: "Basico",
    intermediate: "Intermediario",
    advanced: "Avancado",
  };

  const levelColors: Record<string, string> = {
    beginner: "bg-green-100 text-green-700",
    intermediate: "bg-yellow-100 text-yellow-700",
    advanced: "bg-red-100 text-red-700",
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-gray-50 flex items-center justify-center">
        <div className="h-8 w-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!video) return null;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/dashboard" className="hover:text-blue-600 transition-colors">
            Dashboard
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/dashboard/videos" className="hover:text-blue-600 transition-colors">
            Videos
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900 font-medium">{video.title}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Video Player */}
            <div className="bg-black rounded-2xl overflow-hidden mb-6 shadow-xl">
              <div className="aspect-video">
                <iframe
                  src={getEmbedUrl(video.url)}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={video.title}
                />
              </div>
            </div>

            {/* Video Info */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        levelColors[video.level] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {levelLabels[video.level] || video.level}
                    </span>
                    <span className="text-sm text-gray-500">
                      {video.category.name}
                    </span>
                    {video.duration && (
                      <span className="flex items-center gap-1 text-sm text-gray-500">
                        <Clock className="h-3.5 w-3.5" />
                        {video.duration}
                      </span>
                    )}
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {video.title}
                  </h1>
                </div>

                <button
                  onClick={toggleComplete}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold transition-all shrink-0 ${
                    completed
                      ? "bg-green-100 text-green-700 hover:bg-green-200"
                      : "bg-blue-100 text-blue-700 hover:bg-blue-200"
                  }`}
                >
                  <CheckCircle className="h-5 w-5" />
                  {completed ? "Concluida" : "Marcar como Concluida"}
                </button>
              </div>

              {video.description && (
                <p className="text-gray-600 leading-relaxed">
                  {video.description}
                </p>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-600" />
                Mais de {video.category.name}
              </h3>
              {relatedVideos.length === 0 ? (
                <p className="text-gray-500 text-sm">
                  Nenhuma outra aula nesta categoria.
                </p>
              ) : (
                <div className="space-y-2">
                  {relatedVideos.map((rv) => (
                    <Link
                      key={rv.id}
                      href={`/dashboard/videos/${rv.id}`}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="bg-blue-100 p-2 rounded-lg shrink-0">
                        <BookOpen className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 text-sm truncate">
                          {rv.title}
                        </p>
                        {rv.duration && (
                          <p className="text-xs text-gray-400">{rv.duration}</p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              <Link
                href={`/dashboard/videos?category=${video.category.slug}`}
                className="block mt-4 text-center text-sm text-blue-600 font-semibold hover:underline"
              >
                Ver todas as aulas da categoria
              </Link>
            </div>

            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mt-4">
              <Link
                href="/dashboard/videos"
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium"
              >
                <ArrowLeft className="h-4 w-4" />
                Voltar para todas as aulas
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
