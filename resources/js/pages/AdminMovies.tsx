import { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import { useAdmin } from "../context/AdminContext";
import { useLang } from "../context/LanguageContext";
import { movies as initialMovies, Movie } from "../data/movies";
import { Plus, Pencil, Trash2, X, Search, Film } from "lucide-react";

const emptyMovie: Omit<Movie, "id"> = {
    title: "", year: "", genre: "", duration: "",
    rating: "", image: "", poster: "", director: "",
    studio: "", description: "", status: "now_showing",
};

export default function AdminMovies() {
    const { isAdmin } = useAdmin();
    const { t } = useLang();
    const [movieList, setMovieList] = useState<Movie[]>(initialMovies);
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editMovie, setEditMovie] = useState<Movie | null>(null);
    const [form, setForm] = useState<Omit<Movie, "id">>(emptyMovie);
    const [deleteId, setDeleteId] = useState<number | null>(null);

    useEffect(() => { if (!isAdmin) window.location.href = "/"; }, [isAdmin]);
    if (!isAdmin) return null;

    const filtered = movieList.filter(m =>
        m.title.toLowerCase().includes(search.toLowerCase())
    );

    const openAdd = () => { setForm(emptyMovie); setEditMovie(null); setShowModal(true); };
    const openEdit = (m: Movie) => { setForm({ ...m }); setEditMovie(m); setShowModal(true); };

    const handleSave = () => {
        if (!form.title) return;
        if (editMovie) {
            setMovieList(prev => prev.map(m =>
                m.id === editMovie.id ? { ...form, id: editMovie.id } : m
            ));
        } else {
            const newId = Math.max(...movieList.map(m => m.id)) + 1;
            setMovieList(prev => [...prev, { ...form, id: newId }]);
        }
        setShowModal(false);
    };

    const handleDelete = (id: number) => {
        setMovieList(prev => prev.filter(m => m.id !== id));
        setDeleteId(null);
    };

    const fields = [
        { key: "title", label: t("Title", "Нэр") },
        { key: "year", label: t("Year", "Он") },
        { key: "genre", label: t("Genre", "Төрөл") },
        { key: "duration", label: t("Duration", "Үргэлжлэх хугацаа") },
        { key: "rating", label: t("Rating", "Үнэлгээ") },
        { key: "director", label: t("Director", "Найруулагч") },
        { key: "studio", label: t("Studio", "Студи") },
        { key: "image", label: t("Image URL", "Зургийн зам") },
        { key: "poster", label: t("Poster URL", "Постерийн зам") },
    ];

    return (
        <AdminLayout activeTab="movies">
            <div className="px-4 md:px-8 py-6 md:py-8">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-white text-xl md:text-2xl font-bold">
                            {t("Movies", "Кинонууд")}
                        </h1>
                        <p className="text-gray-400 text-sm">
                            {filtered.length} {t("movies", "кино")}
                        </p>
                    </div>
                    <button
                        onClick={openAdd}
                        className="flex items-center gap-2 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer w-fit"
                        style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}
                    >
                        <Plus className="w-4 h-4" />
                        {t("Add Movie", "Кино нэмэх")}
                    </button>
                </div>

                {/* Search */}
                <div className="flex items-center gap-2 bg-[#1a1a2e] border border-white/10 rounded-xl px-4 py-3 mb-6">
                    <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder={t("Search movies...", "Кино хайх...")}
                        className="bg-transparent text-white text-sm outline-none flex-1 placeholder-gray-500"
                    />
                </div>

                {/* Desktop table */}
                <div className="hidden md:block bg-[#1a1a2e] rounded-2xl overflow-x-auto">
                    <table className="w-full min-w-[640px]">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="text-left text-gray-400 text-xs font-medium px-6 py-4 w-[40%]">
                                    {t("Movie", "Кино")}
                                </th>
                                <th className="text-left text-gray-400 text-xs font-medium px-4 py-4">
                                    {t("Year", "Он")}
                                </th>
                                <th className="text-left text-gray-400 text-xs font-medium px-4 py-4">
                                    {t("Status", "Төлөв")}
                                </th>
                                <th className="text-left text-gray-400 text-xs font-medium px-4 py-4">
                                    {t("Rating", "Үнэлгээ")}
                                </th>
                                <th className="text-right text-gray-400 text-xs font-medium px-6 py-4">
                                    {t("Actions", "Үйлдэл")}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((movie) => (
                                <tr
                                    key={movie.id}
                                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={movie.image}
                                                alt={movie.title}
                                                className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                                                onError={(e) => {
                                                    (e.target as HTMLImageElement).src =
                                                        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=100";
                                                }}
                                            />
                                            <div className="min-w-0">
                                                <p className="text-white text-sm font-medium truncate max-w-[200px]">
                                                    {movie.title}
                                                </p>
                                                <p className="text-gray-500 text-xs truncate max-w-[200px]">
                                                    {movie.genre}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-gray-300 text-sm whitespace-nowrap">
                                        {movie.year}
                                    </td>
                                    <td className="px-4 py-4 whitespace-nowrap">
                                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                                            movie.status === "now_showing"
                                                ? "bg-green-500/20 text-green-400"
                                                : "bg-yellow-500/20 text-yellow-400"
                                        }`}>
                                            {movie.status === "now_showing"
                                                ? t("Now Showing", "Үзүүлж байна")
                                                : t("Coming Soon", "Удахгүй")}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4 text-gray-300 text-sm whitespace-nowrap">
                                        ⭐ {movie.rating}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => openEdit(movie)}
                                                className="w-8 h-8 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 flex items-center justify-center text-blue-400 cursor-pointer transition-colors"
                                                title={t("Edit", "Засах")}
                                            >
                                                <Pencil className="w-3.5 h-3.5" />
                                            </button>
                                            <button
                                                onClick={() => setDeleteId(movie.id)}
                                                className="w-8 h-8 rounded-lg bg-red-500/20 hover:bg-red-500/30 flex items-center justify-center text-red-400 cursor-pointer transition-colors"
                                                title={t("Delete", "Устгах")}
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {/* Хоосон үед */}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-16 text-center">
                                        <Film className="w-10 h-10 text-gray-600 mx-auto mb-3" />
                                        <p className="text-gray-500 text-sm">
                                            {t("No movies found", "Кино олдсонгүй")}
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Mobile cards */}
                <div className="md:hidden flex flex-col gap-3">
                    {filtered.length === 0 && (
                        <div className="text-center py-16">
                            <Film className="w-10 h-10 text-gray-600 mx-auto mb-3" />
                            <p className="text-gray-500 text-sm">
                                {t("No movies found", "Кино олдсонгүй")}
                            </p>
                        </div>
                    )}
                    {filtered.map((movie) => (
                        <div
                            key={movie.id}
                            className="bg-[#1a1a2e] rounded-2xl p-4 flex items-center gap-3"
                        >
                            <img
                                src={movie.image}
                                alt={movie.title}
                                className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src =
                                        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=100";
                                }}
                            />
                            <div className="flex-1 min-w-0">
                                <p className="text-white text-sm font-medium truncate">
                                    {movie.title}
                                </p>
                                <p className="text-gray-500 text-xs mt-0.5">
                                    {movie.year} · ⭐ {movie.rating}
                                </p>
                                <span className={`text-xs px-2 py-0.5 rounded-full mt-1.5 inline-block font-medium ${
                                    movie.status === "now_showing"
                                        ? "bg-green-500/20 text-green-400"
                                        : "bg-yellow-500/20 text-yellow-400"
                                }`}>
                                    {movie.status === "now_showing"
                                        ? t("Showing", "Үзүүлж байна")
                                        : t("Soon", "Удахгүй")}
                                </span>
                            </div>
                            <div className="flex flex-col gap-2 flex-shrink-0">
                                <button
                                    onClick={() => openEdit(movie)}
                                    className="w-8 h-8 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 flex items-center justify-center text-blue-400 cursor-pointer transition-colors"
                                >
                                    <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    onClick={() => setDeleteId(movie.id)}
                                    className="w-8 h-8 rounded-lg bg-red-500/20 hover:bg-red-500/30 flex items-center justify-center text-red-400 cursor-pointer transition-colors"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Add/Edit Modal */}
            {showModal && (
                <div
                    className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
                    onClick={() => setShowModal(false)}
                >
                    <div
                        className="bg-[#1a1a2e] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 sticky top-0 bg-[#1a1a2e] z-10">
                            <h3 className="text-white font-bold text-lg flex items-center gap-2">
                                <Film className="w-5 h-5 text-pink-400" />
                                {editMovie
                                    ? t("Edit Movie", "Кино засах")
                                    : t("Add Movie", "Кино нэмэх")}
                            </h3>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-gray-400 hover:text-white cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6 flex flex-col gap-4">
                            {/* Grid layout - 2 баганат */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {fields.slice(0, 6).map(({ key, label }) => (
                                    <div key={key}>
                                        <label className="text-gray-400 text-xs mb-1 block">{label}</label>
                                        <input
                                            type="text"
                                            value={String(form[key as keyof typeof form])}
                                            onChange={(e) => setForm(prev => ({ ...prev, [key]: e.target.value }))}
                                            className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-pink-400 transition-colors"
                                        />
                                    </div>
                                ))}
                            </div>

                            {/* Image URL, Poster URL — бүтэн өргөн */}
                            {fields.slice(6).map(({ key, label }) => (
                                <div key={key}>
                                    <label className="text-gray-400 text-xs mb-1 block">{label}</label>
                                    <input
                                        type="text"
                                        value={String(form[key as keyof typeof form])}
                                        onChange={(e) => setForm(prev => ({ ...prev, [key]: e.target.value }))}
                                        className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-pink-400 transition-colors"
                                    />
                                </div>
                            ))}

                            {/* Description */}
                            <div>
                                <label className="text-gray-400 text-xs mb-1 block">
                                    {t("Description", "Тайлбар")}
                                </label>
                                <textarea
                                    value={form.description}
                                    onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
                                    rows={3}
                                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-pink-400 resize-none transition-colors"
                                />
                            </div>

                            {/* Status */}
                            <div>
                                <label className="text-gray-400 text-xs mb-1 block">
                                    {t("Status", "Төлөв")}
                                </label>
                                <select
                                    value={form.status}
                                    onChange={(e) => setForm(prev => ({
                                        ...prev,
                                        status: e.target.value as Movie["status"]
                                    }))}
                                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-pink-400 transition-colors"
                                >
                                    <option value="now_showing">
                                        {t("Now Showing", "Одоо үзүүлж байна")}
                                    </option>
                                    <option value="coming_soon">
                                        {t("Coming Soon", "Удахгүй гарах")}
                                    </option>
                                </select>
                            </div>

                            {/* Зургийн preview */}
                            {form.image && (
                                <div>
                                    <label className="text-gray-400 text-xs mb-2 block">
                                        {t("Image Preview", "Зургийн урьдчилан харах")}
                                    </label>
                                    <img
                                        src={form.image}
                                        alt="preview"
                                        className="w-full h-32 object-cover rounded-lg"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = "none";
                                        }}
                                    />
                                </div>
                            )}

                            <div className="flex gap-3 pt-2">
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 py-2.5 rounded-xl border border-white/10 text-gray-400 text-sm hover:bg-white/5 cursor-pointer transition-colors"
                                >
                                    {t("Cancel", "Цуцлах")}
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold hover:opacity-90 cursor-pointer transition-opacity"
                                    style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}
                                >
                                    {t("Save", "Хадгалах")}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete confirm */}
            {deleteId !== null && (
                <div
                    className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
                    onClick={() => setDeleteId(null)}
                >
                    <div
                        className="bg-[#1a1a2e] rounded-2xl p-6 w-full max-w-sm"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
                            <Trash2 className="w-6 h-6 text-red-400" />
                        </div>
                        <h3 className="text-white font-bold text-center mb-2">
                            {t("Delete Movie?", "Кино устгах уу?")}
                        </h3>
                        <p className="text-gray-400 text-sm text-center mb-6">
                            {t("This action cannot be undone.", "Энэ үйлдлийг буцаах боломжгүй.")}
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeleteId(null)}
                                className="flex-1 py-2.5 rounded-xl border border-white/10 text-gray-400 text-sm hover:bg-white/5 cursor-pointer"
                            >
                                {t("Cancel", "Цуцлах")}
                            </button>
                            <button
                                onClick={() => handleDelete(deleteId)}
                                className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-semibold cursor-pointer transition-colors"
                            >
                                {t("Delete", "Устгах")}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}