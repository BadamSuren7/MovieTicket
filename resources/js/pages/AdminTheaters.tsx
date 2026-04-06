import { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import { useAdmin } from "../context/AdminContext";
import { useLang } from "../context/LanguageContext";
import { theaters as initialTheaters, Theater } from "../data/theaters";
import { Plus, Pencil, Trash2, X, Search, Building2, MapPin } from "lucide-react";

const emptyTheater: Omit<Theater, "id"> = {
    name: "", address: "", district: "", city: "Ulaanbaatar",
    phone: "", screens: 0, seats: 0, lat: 47.9,
    lng: 106.9, features: [], image: "", openTime: "10:00", closeTime: "22:00",
};

export default function AdminTheaters() {
    const { isAdmin } = useAdmin();
    const { t } = useLang();
    const [theaterList, setTheaterList] = useState<Theater[]>(initialTheaters);
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editTheater, setEditTheater] = useState<Theater | null>(null);
    const [form, setForm] = useState<Omit<Theater, "id">>(emptyTheater);
    const [featuresInput, setFeaturesInput] = useState("");
    const [deleteId, setDeleteId] = useState<number | null>(null);

    useEffect(() => { if (!isAdmin) window.location.href = "/"; }, [isAdmin]);
    if (!isAdmin) return null;

    const filtered = theaterList.filter(th =>
        th.name.toLowerCase().includes(search.toLowerCase())
    );

    const openAdd = () => {
        setForm(emptyTheater); setFeaturesInput("");
        setEditTheater(null); setShowModal(true);
    };

    const openEdit = (th: Theater) => {
        setForm({ ...th }); setFeaturesInput(th.features.join(", "));
        setEditTheater(th); setShowModal(true);
    };

    const handleSave = () => {
        if (!form.name) return;
        const features = featuresInput.split(",").map(f => f.trim()).filter(Boolean);
        const data = { ...form, features };
        if (editTheater) {
            setTheaterList(prev => prev.map(th => th.id === editTheater.id ? { ...data, id: editTheater.id } : th));
        } else {
            const newId = Math.max(...theaterList.map(th => th.id)) + 1;
            setTheaterList(prev => [...prev, { ...data, id: newId }]);
        }
        setShowModal(false);
    };

    const handleDelete = (id: number) => {
        setTheaterList(prev => prev.filter(th => th.id !== id));
        setDeleteId(null);
    };

    const fields = [
        { key: "name", label: t("Name", "Нэр") },
        { key: "address", label: t("Address", "Хаяг") },
        { key: "district", label: t("District", "Дүүрэг") },
        { key: "phone", label: t("Phone", "Утас") },
        { key: "image", label: t("Image URL", "Зургийн зам") },
        { key: "openTime", label: t("Open Time", "Нээх цаг") },
        { key: "closeTime", label: t("Close Time", "Хаах цаг") },
    ];

    return (
        <AdminLayout activeTab="theaters">
            <div className="px-4 md:px-8 py-6 md:py-8">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-white text-xl md:text-2xl font-bold">
                            {t("Theaters", "Театрууд")}
                        </h1>
                        <p className="text-gray-400 text-sm">
                            {filtered.length} {t("theaters", "театр")}
                        </p>
                    </div>
                    <button onClick={openAdd}
                        className="flex items-center gap-2 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 cursor-pointer w-fit"
                        style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}>
                        <Plus className="w-4 h-4" />
                        {t("Add Theater", "Театр нэмэх")}
                    </button>
                </div>

                {/* Search */}
                <div className="flex items-center gap-2 bg-[#1a1a2e] border border-white/10 rounded-xl px-4 py-3 mb-6">
                    <Search className="w-4 h-4 text-gray-400" />
                    <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                        placeholder={t("Search theaters...", "Театр хайх...")}
                        className="bg-transparent text-white text-sm outline-none flex-1 placeholder-gray-500" />
                </div>

                {/* Desktop table */}
                <div className="hidden md:block bg-[#1a1a2e] rounded-2xl overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="text-left text-gray-400 text-xs font-medium px-6 py-4">{t("Theater", "Театр")}</th>
                                <th className="text-left text-gray-400 text-xs font-medium px-4 py-4">{t("District", "Дүүрэг")}</th>
                                <th className="text-left text-gray-400 text-xs font-medium px-4 py-4">{t("Screens", "Дэлгэц")}</th>
                                <th className="text-left text-gray-400 text-xs font-medium px-4 py-4">{t("Seats", "Суудал")}</th>
                                <th className="text-right text-gray-400 text-xs font-medium px-6 py-4">{t("Actions", "Үйлдэл")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((th) => (
                                <tr key={th.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={th.image} alt={th.name}
                                                className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                                                onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=100"; }} />
                                            <div>
                                                <p className="text-white text-sm font-medium">{th.name}</p>
                                                <p className="text-gray-500 text-xs flex items-center gap-1">
                                                    <MapPin className="w-3 h-3" />{th.address}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-gray-300 text-sm">{th.district}</td>
                                    <td className="px-4 py-4 text-gray-300 text-sm">{th.screens}</td>
                                    <td className="px-4 py-4 text-gray-300 text-sm">{th.seats}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button onClick={() => openEdit(th)}
                                                className="w-8 h-8 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 flex items-center justify-center text-blue-400 cursor-pointer transition-colors">
                                                <Pencil className="w-3.5 h-3.5" />
                                            </button>
                                            <button onClick={() => setDeleteId(th.id)}
                                                className="w-8 h-8 rounded-lg bg-red-500/20 hover:bg-red-500/30 flex items-center justify-center text-red-400 cursor-pointer transition-colors">
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Mobile cards */}
                <div className="md:hidden flex flex-col gap-3">
                    {filtered.map((th) => (
                        <div key={th.id} className="bg-[#1a1a2e] rounded-2xl p-4 flex items-center gap-4">
                            <img src={th.image} alt={th.name}
                                className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                                onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=100"; }} />
                            <div className="flex-1 min-w-0">
                                <p className="text-white text-sm font-medium truncate">{th.name}</p>
                                <p className="text-gray-500 text-xs">{th.district}</p>
                                <p className="text-gray-500 text-xs">
                                    {th.screens} {t("screens", "дэлгэц")} · {th.seats} {t("seats", "суудал")}
                                </p>
                            </div>
                            <div className="flex flex-col gap-2">
                                <button onClick={() => openEdit(th)}
                                    className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 cursor-pointer">
                                    <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button onClick={() => setDeleteId(th.id)}
                                    className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center text-red-400 cursor-pointer">
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Add/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
                    onClick={() => setShowModal(false)}>
                    <div className="bg-[#1a1a2e] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                            <h3 className="text-white font-bold text-lg flex items-center gap-2">
                                <Building2 className="w-5 h-5 text-pink-400" />
                                {editTheater ? t("Edit Theater", "Театр засах") : t("Add Theater", "Театр нэмэх")}
                            </h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white cursor-pointer">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6 flex flex-col gap-4">
                            {fields.map(({ key, label }) => (
                                <div key={key}>
                                    <label className="text-gray-400 text-xs mb-1 block">{label}</label>
                                    <input type="text"
                                        value={String(form[key as keyof typeof form])}
                                        onChange={(e) => setForm(prev => ({ ...prev, [key]: e.target.value }))}
                                        className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-pink-400" />
                                </div>
                            ))}

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-gray-400 text-xs mb-1 block">{t("Screens", "Дэлгэц")}</label>
                                    <input type="number" value={form.screens}
                                        onChange={(e) => setForm(prev => ({ ...prev, screens: Number(e.target.value) }))}
                                        className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-pink-400" />
                                </div>
                                <div>
                                    <label className="text-gray-400 text-xs mb-1 block">{t("Seats", "Суудал")}</label>
                                    <input type="number" value={form.seats}
                                        onChange={(e) => setForm(prev => ({ ...prev, seats: Number(e.target.value) }))}
                                        className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-pink-400" />
                                </div>
                            </div>

                            <div>
                                <label className="text-gray-400 text-xs mb-1 block">
                                    {t("Features (comma separated)", "Онцлог (таслалаар тусгаарла)")}
                                </label>
                                <input type="text" value={featuresInput}
                                    onChange={(e) => setFeaturesInput(e.target.value)}
                                    placeholder="IMAX, 4DX, VIP Hall"
                                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-pink-400" />
                            </div>

                            <div className="flex gap-3 pt-2">
                                <button onClick={() => setShowModal(false)}
                                    className="flex-1 py-2.5 rounded-xl border border-white/10 text-gray-400 text-sm hover:bg-white/5 cursor-pointer">
                                    {t("Cancel", "Цуцлах")}
                                </button>
                                <button onClick={handleSave}
                                    className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold hover:opacity-90 cursor-pointer"
                                    style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}>
                                    {t("Save", "Хадгалах")}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete confirm */}
            {deleteId !== null && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
                    onClick={() => setDeleteId(null)}>
                    <div className="bg-[#1a1a2e] rounded-2xl p-6 w-full max-w-sm"
                        onClick={(e) => e.stopPropagation()}>
                        <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
                            <Trash2 className="w-6 h-6 text-red-400" />
                        </div>
                        <h3 className="text-white font-bold text-center mb-2">
                            {t("Delete Theater?", "Театр устгах уу?")}
                        </h3>
                        <p className="text-gray-400 text-sm text-center mb-6">
                            {t("This action cannot be undone.", "Энэ үйлдлийг буцаах боломжгүй.")}
                        </p>
                        <div className="flex gap-3">
                            <button onClick={() => setDeleteId(null)}
                                className="flex-1 py-2.5 rounded-xl border border-white/10 text-gray-400 text-sm cursor-pointer">
                                {t("Cancel", "Цуцлах")}
                            </button>
                            <button onClick={() => handleDelete(deleteId)}
                                className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-semibold cursor-pointer">
                                {t("Delete", "Устгах")}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}