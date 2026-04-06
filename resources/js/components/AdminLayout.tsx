import { useState, ReactNode } from "react";
import { useAdmin } from "../context/AdminContext";
import { useLang } from "../context/LanguageContext";
import { Shield, Film, Building2, LayoutDashboard, LogOut, Menu, X, ChevronRight } from "lucide-react";

interface Props {
    children: ReactNode;
    activeTab: string;
}

export default function AdminLayout({ children, activeTab }: Props) {
    const { adminLogout } = useAdmin();
    const { t, lang, toggleLang } = useLang();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navItems = [
        { key: "dashboard", label: t("Dashboard", "Хяналтын самбар"), icon: <LayoutDashboard className="w-5 h-5" />, href: "/admin" },
        { key: "movies", label: t("Movies", "Кинонууд"), icon: <Film className="w-5 h-5" />, href: "/admin/movies" },
        { key: "theaters", label: t("Theaters", "Театрууд"), icon: <Building2 className="w-5 h-5" />, href: "/admin/theaters" },
    ];

    const handleLogout = () => {
        adminLogout();
        window.location.href = "/";
    };

    const SidebarContent = () => (
        <>
            <div className="px-6 py-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                    <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}
                    >
                        <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <p className="text-white font-bold text-sm">CineVault</p>
                        <p className="text-gray-500 text-xs">{t("Admin Panel", "Админ самбар")}</p>
                    </div>
                </div>
            </div>

            <nav className="flex-1 px-4 py-6 flex flex-col gap-1">
                {navItems.map((item) => (
                    <a
                        key={item.key}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all"
                        style={activeTab === item.key
                            ? { background: "rgba(236,72,153,0.1)", color: "#ec4899" }
                            : { color: "#9ca3af" }
                        }
                    >
                        {item.icon}
                        {item.label}
                        {activeTab === item.key && <ChevronRight className="w-4 h-4 ml-auto" />}
                    </a>
                ))}
            </nav>

            <div className="px-4 py-4 border-t border-white/10 flex flex-col gap-2">
                <button
                    onClick={toggleLang}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                >
                    <span className={lang === "MN" ? "text-pink-400 font-bold" : ""}>MN</span>
                    <span className="text-gray-600">|</span>
                    <span className={lang === "EN" ? "text-pink-400 font-bold" : ""}>EN</span>
                </button>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all cursor-pointer text-sm"
                >
                    <LogOut className="w-5 h-5" />
                    {t("Sign Out", "Гарах")}
                </button>
            </div>
        </>
    );

    return (
        <div className="bg-black min-h-screen flex overflow-x-hidden">

            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex flex-col w-64 bg-[#0a0a0f] border-r border-white/10 fixed h-full z-40">
                <SidebarContent />
            </aside>

            {/* Mobile header */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f] border-b border-white/10 px-4 py-3 flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                    <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}
                    >
                        <Shield className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-white font-bold text-sm">CineVault Admin</span>
                </div>
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="text-white cursor-pointer flex-shrink-0"
                >
                    <Menu className="w-6 h-6" />
                </button>
            </div>

            {/* Mobile Sidebar */}
            {sidebarOpen && (
                <div className="lg:hidden fixed inset-0 z-[60] flex">
                    <div
                        className="flex-1 bg-black/60"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <div className="w-64 bg-[#0a0a0f] border-l border-white/10 flex flex-col">
                        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                            <span className="text-white font-bold text-sm">CineVault Admin</span>
                            <button
                                onClick={() => setSidebarOpen(false)}
                                className="text-gray-400 hover:text-white cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <SidebarContent />
                    </div>
                </div>
            )}

            {/* Main content */}
            <main className="flex-1 lg:ml-64 pt-14 lg:pt-0 min-h-screen w-full overflow-x-hidden">
                {children}
            </main>
        </div>
    );
}