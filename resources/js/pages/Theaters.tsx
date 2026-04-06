import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { theaters } from "../data/theaters";
import { MapPin, Phone, Clock, Monitor, Users, Star, ChevronRight, X } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const featureColors: Record<string, string> = {
    "IMAX": "#00d4ff",
    "4DX": "#f5a623",
    "VIP Hall": "#9b59f5",
    "Dolby Atmos": "#00e896",
    "Dolby Sound": "#00e896",
    "3D": "#ec4899",
    "Cafe": "#f5a623",
    "Parking": "#6b7280",
    "Food Court": "#f5a623",
    "Bar": "#e8192c",
    "Bookstore": "#9b59f5",
    "Classic Hall": "#6b7280",
};

export default function Theaters() {
    const { t } = useLang();
    const [selectedDistrict, setSelectedDistrict] = useState("All");
    const [selectedTheater, setSelectedTheater] = useState(theaters[0]);
    const [showDetail, setShowDetail] = useState(false);

    const districts = [
        { en: "All", mn: "Бүгд" },
        { en: "Sukhbaatar", mn: "Сүхбаатар" },
        { en: "Chingeltei", mn: "Чингэлтэй" },
        { en: "Khan-Uul", mn: "Хан-Уул" },
        { en: "Bayanzurkh", mn: "Баянзүрх" },
        { en: "Bayangol", mn: "Баянгол" },
    ];

    const filtered = selectedDistrict === "All"
        ? theaters
        : theaters.filter((th) => th.district === selectedDistrict);

    const stats = [
        { icon: <Monitor className="w-4 h-4 md:w-5 md:h-5 text-pink-400" />, value: selectedTheater.screens, label: t("Screens", "Дэлгэц") },
        { icon: <Users className="w-4 h-4 md:w-5 md:h-5 text-pink-400" />, value: selectedTheater.seats, label: t("Seats", "Суудал") },
        { icon: <Clock className="w-4 h-4 md:w-5 md:h-5 text-pink-400" />, value: selectedTheater.openTime, label: t("Opens", "Нээгддэг") },
        { icon: <Clock className="w-4 h-4 md:w-5 md:h-5 text-pink-400" />, value: selectedTheater.closeTime, label: t("Closes", "Хаагддаг") },
    ];

    return (
        <div className="bg-black min-h-screen">
            <Navbar />

            <div className="pt-24 md:pt-28 px-4 md:px-10 pb-16">

                {/* Гарчиг */}
                <div className="mb-6 md:mb-8">
                    <h1 className="text-white text-2xl md:text-3xl font-bold mb-2">
                        {t("Theaters", "Кино театрууд")}
                    </h1>
                    <p className="text-gray-400 text-sm">
                        {t(
                            `${theaters.length} cinemas in Ulaanbaatar`,
                            `Улаанбаатар хотын ${theaters.length} кино театр`
                        )}
                    </p>
                </div>

                {/* District filter */}
                <div className="flex gap-2 md:gap-3 mb-6 md:mb-8 overflow-x-auto pb-2"
                    style={{ scrollbarWidth: "none" }}>
                    {districts.map((d) => (
                        <button
                            key={d.en}
                            onClick={() => setSelectedDistrict(d.en)}
                            className="px-4 md:px-5 py-2 rounded-full text-xs md:text-sm font-medium transition-all cursor-pointer flex-shrink-0"
                            style={selectedDistrict === d.en
                                ? { background: "linear-gradient(to right, #e8192c, #ec4899)", color: "white" }
                                : { background: "rgba(255,255,255,0.08)", color: "#9ca3af" }
                            }
                        >
                            {t(d.en, d.mn)}
                        </button>
                    ))}
                </div>

                {/* Desktop: grid, Mobile: жагсаалт + modal */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">

                    {/* Театрын жагсаалт */}
                    <div className="col-span-1 flex flex-col gap-3 lg:max-h-[700px] lg:overflow-y-auto lg:pr-2"
                        style={{ scrollbarWidth: "thin", scrollbarColor: "#ec4899 transparent" }}>
                        {filtered.map((theater) => (
                            <button
                                key={theater.id}
                                onClick={() => {
                                    setSelectedTheater(theater);
                                    setShowDetail(true);
                                }}
                                className="text-left rounded-2xl overflow-hidden transition-all cursor-pointer border"
                                style={{
                                    background: selectedTheater.id === theater.id
                                        ? "rgba(236,72,153,0.1)"
                                        : "rgba(255,255,255,0.03)",
                                    borderColor: selectedTheater.id === theater.id
                                        ? "#ec4899"
                                        : "rgba(255,255,255,0.08)"
                                }}
                            >
                                <div className="flex gap-3 md:gap-4 p-3 md:p-4">
                                    <img
                                        src={theater.image}
                                        alt={theater.name}
                                        className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-xl flex-shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-white font-semibold text-sm mb-1 truncate">
                                            {theater.name}
                                        </h3>
                                        <div className="flex items-center gap-1 mb-2">
                                            <MapPin className="w-3 h-3 text-pink-400 flex-shrink-0" />
                                            <p className="text-gray-400 text-xs truncate">
                                                {theater.district}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-3 text-xs text-gray-500">
                                            <span className="flex items-center gap-1">
                                                <Monitor className="w-3 h-3" />
                                                {theater.screens} {t("screens", "дэлгэц")}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Users className="w-3 h-3" />
                                                {theater.seats}
                                            </span>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-gray-500 flex-shrink-0 self-center" />
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Desktop: баруун дэлгэрэнгүй */}
                    <div className="hidden lg:block col-span-2">
                        <TheaterDetail theater={selectedTheater} stats={stats} t={t} />
                    </div>
                </div>
            </div>

            {/* Mobile: modal */}
            {showDetail && (
                <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-end lg:hidden"
                    onClick={() => setShowDetail(false)}>
                    <div
                        className="w-full bg-[#0a0a0f] rounded-t-3xl max-h-[85vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Хаах */}
                        <div className="flex items-center justify-between px-5 pt-5 pb-2">
                            <h3 className="text-white font-bold text-lg">{selectedTheater.name}</h3>
                            <button
                                onClick={() => setShowDetail(false)}
                                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        <TheaterDetail theater={selectedTheater} stats={stats} t={t} />
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
}

// ── Дэлгэрэнгүй хэсэг (Desktop + Mobile modal хоёуланд ашиглана) ──
function TheaterDetail({
    theater,
    stats,
    t,
}: {
    theater: (typeof theaters)[0];
    stats: { icon: React.ReactNode; value: string | number; label: string }[];
    t: (en: string, mn: string) => string;
}) {
    const featureColors: Record<string, string> = {
        "IMAX": "#00d4ff", "4DX": "#f5a623", "VIP Hall": "#9b59f5",
        "Dolby Atmos": "#00e896", "Dolby Sound": "#00e896", "3D": "#ec4899",
        "Cafe": "#f5a623", "Parking": "#6b7280", "Food Court": "#f5a623",
        "Bar": "#e8192c", "Bookstore": "#9b59f5", "Classic Hall": "#6b7280",
    };

    return (
        <div className="bg-[#1a1a2e] rounded-2xl overflow-hidden">

            {/* Зураг */}
            <div className="relative">
                <img
                    src={theater.image}
                    alt={theater.name}
                    className="w-full h-44 md:h-56 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 md:left-6">
                    <h2 className="text-white text-xl md:text-2xl font-bold">{theater.name}</h2>
                    <div className="flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3 md:w-4 md:h-4 text-pink-400" />
                        <span className="text-gray-300 text-xs md:text-sm">{theater.address}</span>
                    </div>
                </div>
            </div>

            <div className="p-4 md:p-6">

                {/* Статистик */}
                <div className="grid grid-cols-4 gap-2 md:gap-4 mb-5 md:mb-6">
                    {stats.map((item, i) => (
                        <div key={i} className="bg-black/30 rounded-xl p-3 md:p-4 text-center">
                            <div className="flex justify-center mb-1 md:mb-2">{item.icon}</div>
                            <p className="text-white font-bold text-sm md:text-lg">{item.value}</p>
                            <p className="text-gray-400 text-xs">{item.label}</p>
                        </div>
                    ))}
                </div>

                {/* Утас */}
                <div className="flex items-center gap-2 mb-5 bg-black/30 rounded-xl px-4 py-3">
                    <Phone className="w-4 h-4 text-pink-400 flex-shrink-0" />
                    <span className="text-white text-sm">{theater.phone}</span>
                </div>

                {/* Features */}
                <div className="mb-5">
                    <h4 className="text-white text-sm font-semibold mb-3">
                        {t("Features", "Онцлог")}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {theater.features.map((f) => (
                            <span
                                key={f}
                                className="px-3 py-1 rounded-full text-xs font-semibold"
                                style={{
                                    background: `${featureColors[f] || "#6b7280"}20`,
                                    color: featureColors[f] || "#6b7280",
                                    border: `1px solid ${featureColors[f] || "#6b7280"}40`
                                }}
                            >
                                {f}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Байршил */}
                <div className="mb-5">
                    <h4 className="text-white text-sm font-semibold mb-3 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-pink-400" />
                        {t("Location", "Байршил")}
                    </h4>
                    <a
                        href={`https://www.google.com/maps?q=${theater.lat},${theater.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between bg-black/30 rounded-xl px-4 py-4 hover:bg-black/50 transition-colors cursor-pointer group"
                    >
                        <div>
                            <p className="text-white text-sm font-medium">{theater.name}</p>
                            <p className="text-gray-400 text-xs mt-0.5">
                                {theater.address}, {theater.city}
                            </p>
                        </div>
                        <div className="flex items-center gap-2 text-pink-400 text-xs font-medium group-hover:gap-3 transition-all">
                            <span>Google Maps</span>
                            <ChevronRight className="w-4 h-4" />
                        </div>
                    </a>
                </div>

                {/* Тасалбар авах */}
                <a
                    href="/movies"
                    className="w-full flex items-center justify-center gap-2 text-white py-3 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity cursor-pointer"
                    style={{ background: "linear-gradient(to right, #e8192c, #ec4899)" }}
                >
                    <Star className="w-4 h-4" />
                    {t("Buy Tickets at This Theater", "Энэ театрт тасалбар авах")}
                </a>

            </div>
        </div>
    );
}