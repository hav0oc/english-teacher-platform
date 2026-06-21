"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  Pencil,
  Trash2,
  ArrowLeft,
  Video,
  Eye,
  EyeOff,
} from "lucide-react";

interface VideoItem {
  id: string;
  title: string;
  description: string | null;
  url: string;
  level: string;
  published: boolean;
  duration: string | null;
  category: { id: string; name: string };
}

export default function AdminVideosPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingVideo, setEditingVideo] = useState<VideoItem | null>(null);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);

  useEffect(() => {
    if (status === "unauthenticated" || (session && session.user.role !== "admin")) {
      router.push("/dashboard");
    }
  }, [status, session, router]);

  useEffect(() => {
    const fetchData = async () => {
      const [videosRes, catsRes] = await Promise.all([
        fetch("/api/admin/videos"),
        fetch("/api/categories"),
      ]);
      setVideos(await videosRes.json());
      setCategories(await catsRes.json());
      setLoading(false);
    };

    if (session?.user.role === "admin") fetchData();
  }, [session]);

  const deleteVideo = async (id: string) => {
    if (!confirm("Tem certeza que deseja deletar este video?")) return;

    await fetch("/api/admin/videos", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    setVideos(videos.filter((v) => v.id !== id));
  };

  const togglePublished = async (video: VideoItem) => {
    const res = await fetch("/api/admin/videos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: video.id, published: !video.published }),
    });

    if (res.ok) {
      setVideos(
        videos.map((v) =>
          v.id === video.id ? { ...v, published: !v.published } : v
        )
      );
    }
  };

  const saveEdit = async () => {
    if (!editingVideo) return;

    const res = await fetch("/api/admin/videos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingVideo.id,
        title: editingVideo.title,
        description: editingVideo.description,
        url: editingVideo.url,
        level: editingVideo.level,
        duration: editingVideo.duration,
        categoryId: editingVideo.category.id,
      }),
    });

    if (res.ok) {
      const updated = await res.json();
      setVideos(
        videos.map((v) => (v.id === updated.id ? { ...v, ...updated } : v))
      );
      setEditingVideo(null);
    }
  };

  const levelLabels: Record<string, string> = {
    beginner: "Basico",
    intermediate: "Intermediario",
    advanced: "Avancado",
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-gray-50 flex items-center justify-center">
        <div className="h-8 w-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="p-2 hover:bg-white rounded-lg transition-colors text-gray-500"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gerenciar Videos</h1>
              <p className="text-gray-500">{videos.length} videos cadastrados</p>
            </div>
          </div>
          <Link
            href="/admin/videos/new"
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            <Plus className="h-5 w-5" />
            Novo Video
          </Link>
        </div>

        {/* Edit Modal */}
        {editingVideo && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Editar Video</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Titulo</label>
                  <input
                    type="text"
                    value={editingVideo.title}
                    onChange={(e) => setEditingVideo({ ...editingVideo, title: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">URL do Video</label>
                  <input
                    type="text"
                    value={editingVideo.url}
                    onChange={(e) => setEditingVideo({ ...editingVideo, url: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Descricao</label>
                  <textarea
                    value={editingVideo.description || ""}
                    onChange={(e) => setEditingVideo({ ...editingVideo, description: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Nivel</label>
                    <select
                      value={editingVideo.level}
                      onChange={(e) => setEditingVideo({ ...editingVideo, level: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    >
                      <option value="beginner">Basico</option>
                      <option value="intermediate">Intermediario</option>
                      <option value="advanced">Avancado</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Duracao</label>
                    <input
                      type="text"
                      value={editingVideo.duration || ""}
                      onChange={(e) => setEditingVideo({ ...editingVideo, duration: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                      placeholder="Ex: 15:30"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Categoria</label>
                  <select
                    value={editingVideo.category.id}
                    onChange={(e) => {
                      const cat = categories.find((c) => c.id === e.target.value);
                      if (cat) setEditingVideo({ ...editingVideo, category: cat });
                    }}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setEditingVideo(null)}
                  className="flex-1 py-2.5 border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={saveEdit}
                  className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                >
                  Salvar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Videos Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          {videos.length === 0 ? (
            <div className="text-center py-16">
              <Video className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nenhum video cadastrado
              </h3>
              <p className="text-gray-500 mb-4">
                Comece adicionando seu primeiro video.
              </p>
              <Link
                href="/admin/videos/new"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold"
              >
                <Plus className="h-5 w-5" />
                Adicionar Video
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-500 border-b border-gray-100 bg-gray-50">
                    <th className="px-6 py-3 font-semibold">Titulo</th>
                    <th className="px-6 py-3 font-semibold">Categoria</th>
                    <th className="px-6 py-3 font-semibold">Nivel</th>
                    <th className="px-6 py-3 font-semibold">Duracao</th>
                    <th className="px-6 py-3 font-semibold">Status</th>
                    <th className="px-6 py-3 font-semibold">Acoes</th>
                  </tr>
                </thead>
                <tbody>
                  {videos.map((video) => (
                    <tr key={video.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-900">{video.title}</p>
                      </td>
                      <td className="px-6 py-4 text-gray-500">{video.category.name}</td>
                      <td className="px-6 py-4">
                        <span className="text-xs font-semibold px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                          {levelLabels[video.level] || video.level}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500">{video.duration || "-"}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => togglePublished(video)}
                          className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                            video.published
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {video.published ? (
                            <>
                              <Eye className="h-3 w-3" /> Publicado
                            </>
                          ) : (
                            <>
                              <EyeOff className="h-3 w-3" /> Rascunho
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setEditingVideo(video)}
                            className="p-2 hover:bg-blue-50 rounded-lg text-gray-500 hover:text-blue-600 transition-colors"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => deleteVideo(video.id)}
                            className="p-2 hover:bg-red-50 rounded-lg text-gray-500 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
