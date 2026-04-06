import { useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import { useAdmin } from "../context/AdminContext";
import { useLang } from "../context/LanguageContext";
import { movies } from "../data/movies";
import { theaters } from "../data/theaters";
import { Film, Building2, Star, TrendingUp } from "lucide-react";

export default function Admin() {
    const { isAdmin } = useAdmin();
    const { t } = useLang();

    useEffect(() => {
        if (!isAdmin) window.location.href = "/";
    }, [isAdmin]);

    if (!isAdmin) return null;

    const stats = [
        { icon: <Film className="w-6 h-6" />, label: t("Total Movies", "Нийт кино"), value: movies.length, color: "#c026d3" },
        { icon: <Star className="w-6 h-6" />, label: t("Now Showing", "Одоо үзүүлж байна"), value: movies.filter(m => m.status === "now_showing").length, color: "#e8192c" },
        { icon: <TrendingUp className="w-6 h-6" />, label: t("Coming Soon", "Удахгүй гарах"), value: movies.filter(m => m.status === "coming_soon").length, color: "#ec4899" },
        { icon: <Building2 className="w-6 h-6" />, label: t("Theaters", "Театрууд"), value: theaters.length, color: "#9b59f5" },
    ];

    return (
        <AdminLayout activeTab="dashboard">
            <div className="px-4 md:px-8 py-6 md:py-8">

                <div className="mb-8">
                    <h1 className="text-white text-2xl md:text-3xl font-bold mb-1">
                        {t("Dashboard", "Хяналтын самбар")}
                    </h1>
                    <p className="text-gray-400 text-sm">
                        {t("Welcome back, Admin", "Тавтай морил, Админ")}
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {stats.map((s, i) => (
                        <div key={i} className="bg-[#1a1a2e] rounded-2xl p-5">
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3"
                                style={{ background: `${s.color}25`, color: s.color }}>
                                {s.icon}
                            </div>
                            <p className="text-white text-2xl font-black mb-1">{s.value}</p>
                            <p className="text-gray-400 text-xs">{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* Quick links */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <a href="/admin/movies"
                        className="bg-[#1a1a2e] rounded-2xl p-6 flex items-center justify-between hover:bg-[#222240] transition-colors cursor-pointer group">
                        <div>
                            <h3 className="text-white font-bold mb-1">{t("Manage Movies", "Кино удирдах")}</h3>
                            <p className="text-gray-400 text-sm">{t("Add, edit, delete movies", "Кино нэмэх, засах, устгах")}</p>
                        </div>
                        <Film className="w-8 h-8 text-pink-400 group-hover:scale-110 transition-transform" />
                    </a>
                    <a href="/admin/theaters"
                        className="bg-[#1a1a2e] rounded-2xl p-6 flex items-center justify-between hover:bg-[#222240] transition-colors cursor-pointer group">
                        <div>
                            <h3 className="text-white font-bold mb-1">{t("Manage Theaters", "Театр удирдах")}</h3>
                            <p className="text-gray-400 text-sm">{t("Add, edit, delete theaters", "Театр нэмэх, засах, устгах")}</p>
                        </div>
                        <Building2 className="w-8 h-8 text-purple-400 group-hover:scale-110 transition-transform" />
                    </a>
                </div>
            </div>
        </AdminLayout>
    );
}