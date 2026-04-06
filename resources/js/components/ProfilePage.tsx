import { useState } from "react";
import { User, Mail, Phone, Ticket, Heart, Settings, LogOut, CalendarDays, Edit3 } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const orderHistory = [
    { id: "#TK001", movie: "Guardians of the Galaxy", date: "2025-01-15", seats: "C-5, C-6", price: "₮25,000", status: "Confirmed" },
    { id: "#TK002", movie: "Avengers: Endgame", date: "2025-01-20", seats: "A-3", price: "₮12,500", status: "Confirmed" },
    { id: "#TK003", movie: "Interstellar", date: "2025-02-01", seats: "D-8, D-9", price: "₮25,000", status: "Cancelled" },
];

export default function ProfilePage() {
    const { t } = useLang();
    const [activeMenu, setActiveMenu] = useState(0);

    const menuItems = [
        { icon: <User className="w-4 h-4" />, label: t("My Information", "Миний мэдээлэл") },
        { icon: <Ticket className="w-4 h-4" />, label: t("Order History", "Захиалгын түүх") },
        { icon: <Heart className="w-4 h-4" />, label: t("Favorite Movies", "Дуртай кинонууд") },
        { icon: <Settings className="w-4 h-4" />, label: t("Settings", "Тохиргоо") },
    ];

    return (
        <div className="pt-24 md:pt-28 px-4 md:px-16 pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">

                {/* Зүүн хэсэг */}
                <div className="col-span-1 flex flex-col gap-4">
                    <div className="bg-[#1a1a2e] rounded-2xl p-6 md:p-8 text-center">
                        <div className="relative w-20 h-20 md:w-24 md:h-24 mx-auto mb-4">
                            <div
                                className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-white text-2xl md:text-3xl font-bold"
                                style={{ background: "linear-gradient(to bottom right, #c026d3, #ec4899)" }}
                            >
                                J
                            </div>
                            <button className="absolute bottom-0 right-0 w-6 h-6 md:w-7 md:h-7 rounded-full bg-pink-500 flex items-center justify-center cursor-pointer hover:bg-pink-600 transition-colors">
                                <Edit3 className="w-3 h-3 text-white" />
                            </button>
                        </div>
                        <h2 className="text-white text-lg md:text-xl font-bold mb-1">John Doe</h2>
                        <p className="text-gray-400 text-sm mb-6">johndoe@gmail.com</p>

                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <div className="bg-black/30 rounded-xl p-3">
                                <p className="text-white text-xl font-bold">12</p>
                                <p className="text-gray-400 text-xs">{t("Bookings", "Захиалга")}</p>
                            </div>
                            <div className="bg-black/30 rounded-xl p-3">
                                <p className="text-white text-xl font-bold">5</p>
                                <p className="text-gray-400 text-xs">{t("Favorites", "Дуртай")}</p>
                            </div>
                        </div>

                        <button
                            className="w-full py-2 rounded-full text-white text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
                            style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}
                        >
                            {t("Edit Profile", "Профайл засах")}
                        </button>
                    </div>

                    <div className="bg-[#1a1a2e] rounded-2xl p-4">
                        {menuItems.map((item, i) => (
                            <button key={i} onClick={() => setActiveMenu(i)}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer text-sm"
                                style={activeMenu === i
                                    ? { background: "rgba(236,72,153,0.1)", color: "#ec4899" }
                                    : { color: "#9ca3af" }}>
                                {item.icon}
                                {item.label}
                            </button>
                        ))}
                        <div className="border-t border-white/10 mt-2 pt-2">
                            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all cursor-pointer text-sm">
                                <LogOut className="w-4 h-4" />
                                {t("Sign Out", "Гарах")}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Баруун хэсэг */}
                <div className="col-span-1 lg:col-span-2 flex flex-col gap-6">

                    <div className="bg-[#1a1a2e] rounded-2xl p-6 md:p-8">
                        <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2">
                            <User className="w-5 h-5 text-pink-400" />
                            {t("Personal Information", "Хувийн мэдээлэл")}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="text-gray-400 text-xs mb-1 block">{t("First Name", "Нэр")}</label>
                                <input type="text" defaultValue="John"
                                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-pink-400" />
                            </div>
                            <div>
                                <label className="text-gray-400 text-xs mb-1 block">{t("Last Name", "Овог")}</label>
                                <input type="text" defaultValue="Doe"
                                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-pink-400" />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-gray-400 text-xs mb-1 block">{t("Email Address", "Имэйл хаяг")}</label>
                                <div className="flex items-center gap-2 w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3">
                                    <Mail className="w-4 h-4 text-pink-400 flex-shrink-0" />
                                    <input type="email" defaultValue="johndoe@gmail.com"
                                        className="bg-transparent text-white text-sm outline-none flex-1" />
                                </div>
                            </div>
                            <div>
                                <label className="text-gray-400 text-xs mb-1 block">{t("Phone Number", "Утасны дугаар")}</label>
                                <div className="flex items-center gap-2 w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3">
                                    <Phone className="w-4 h-4 text-pink-400 flex-shrink-0" />
                                    <input type="text" defaultValue="+976 9999 9999"
                                        className="bg-transparent text-white text-sm outline-none flex-1" />
                                </div>
                            </div>
                            <div>
                                <label className="text-gray-400 text-xs mb-1 block">{t("Date of Birth", "Төрсөн огноо")}</label>
                                <div className="flex items-center gap-2 w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3">
                                    <CalendarDays className="w-4 h-4 text-pink-400 flex-shrink-0" />
                                    <input type="text" defaultValue="1995-05-20"
                                        className="bg-transparent text-white text-sm outline-none flex-1" />
                                </div>
                            </div>
                        </div>
                        <button
                            className="mt-6 px-8 py-2 rounded-full text-white text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
                            style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}>
                            {t("Save Changes", "Хадгалах")}
                        </button>
                    </div>

                    <div className="bg-[#1a1a2e] rounded-2xl p-6 md:p-8">
                        <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2">
                            <Ticket className="w-5 h-5 text-pink-400" />
                            {t("Order History", "Захиалгын түүх")}
                        </h3>
                        <div className="flex flex-col gap-3">
                            {orderHistory.map((order) => (
                                <div key={order.id}
                                    className="flex items-center justify-between bg-black/30 rounded-xl px-4 md:px-5 py-4">
                                    <div className="flex items-center gap-3 md:gap-4">
                                        <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                                            style={{ background: "linear-gradient(to bottom right, #c026d3, #ec4899)" }}>
                                            <Ticket className="w-4 h-4 md:w-5 md:h-5 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-white text-xs md:text-sm font-medium">{order.movie}</p>
                                            <p className="text-gray-400 text-xs">
                                                {order.date} · {t("Seats:", "Суудал:")} {order.seats}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-white text-sm font-semibold mb-1">{order.price}</p>
                                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                                            order.status === "Confirmed"
                                                ? "bg-green-500/20 text-green-400"
                                                : "bg-red-500/20 text-red-400"
                                        }`}>
                                            {order.status === "Confirmed"
                                                ? t("Confirmed", "Баталгаажсан")
                                                : t("Cancelled", "Цуцлагдсан")}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}