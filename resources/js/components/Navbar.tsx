import { useState } from "react";
import { UserCircle, Menu, X } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import LoginModal from "./LoginModal";
import SignupModal from "./SignupModal";
import ForgotPasswordModal from "./ForgotPasswordModal";

export default function Navbar() {
    const { lang, toggleLang, t } = useLang();
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isSignupOpen, setIsSignupOpen] = useState(false);
    const [isForgotOpen, setIsForgotOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        { name: t("Home", "Нүүр"), href: "/" },
        { name: t("Movies", "Кинонууд"), href: "/movies" },
        { name: t("Theaters", "Театрууд"), href: "/theaters" },
        { name: t("Favorites", "Дуртай"), href: "/favorites" },
    ];

    return (
        <>
            <nav className="absolute top-0 left-0 w-full z-50 px-4 md:px-10 py-4 md:py-5">
                <div className="flex items-center justify-between">

                    {/* Лого */}
                    <div className="text-white text-xl md:text-2xl font-bold">
                        <span style={{
                            background: "linear-gradient(to right, #c026d3, #ec4899)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent"
                        }}>C</span>ineVault
                    </div>

                    {/* Desktop навигац */}
                    <div className="hidden md:flex gap-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-2">
                        {links.map((item) => (
                            <a key={item.name} href={item.href}
                                className="text-white text-sm hover:text-pink-400 transition-colors">
                                {item.name}
                            </a>
                        ))}
                    </div>

                    {/* Баруун тал */}
                    <div className="flex items-center gap-2 md:gap-3">

                        {/* Хэл солих товч */}
                        <button
                            onClick={toggleLang}
                            className="flex items-center gap-1 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full px-3 py-1.5 text-white text-xs font-semibold transition-all cursor-pointer"
                        >
                            <span className={lang === "MN" ? "text-pink-400" : "text-white/50"}>MN</span>
                            <span className="text-white/30">|</span>
                            <span className={lang === "EN" ? "text-pink-400" : "text-white/50"}>EN</span>
                        </button>

                        {/* Login / Profile */}
                        {isLoggedIn ? (
                            <a href="/profile" className="flex items-center gap-2 cursor-pointer group">
                                <div
                                    className="w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center text-white font-bold text-sm group-hover:opacity-80 transition-opacity"
                                    style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}
                                >
                                    J
                                </div>
                                <span className="hidden md:block text-white text-sm group-hover:text-pink-400 transition-colors">
                                    John
                                </span>
                            </a>
                        ) : (
                            <button
                                onClick={() => setIsLoginOpen(true)}
                                className="flex items-center gap-2 text-white px-3 md:px-5 py-2 rounded-full text-sm font-medium cursor-pointer hover:opacity-90 transition-opacity"
                                style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}
                            >
                                <UserCircle className="w-4 h-4" />
                                <span className="hidden sm:block">{t("Log In", "Нэвтрэх")}</span>
                            </button>
                        )}

                        {/* Mobile hamburger */}
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="md:hidden text-white p-1 cursor-pointer"
                        >
                            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {menuOpen && (
                    <div className="md:hidden mt-3 bg-black/90 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col gap-2">
                        {links.map((item) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="text-white text-sm py-2 px-4 rounded-xl hover:bg-white/10 transition-colors"
                                    >
                                        {item.name}
                                    </a>
                                ))}
                    </div>
                )}
            </nav>

            <LoginModal
                isOpen={isLoginOpen}
                onClose={() => setIsLoginOpen(false)}
                onSwitchToSignup={() => setIsSignupOpen(true)}
                onSwitchToForgot={() => setIsForgotOpen(true)}
                onLoginSuccess={() => { setIsLoginOpen(false); setIsLoggedIn(true); }}
            />
            <SignupModal
                isOpen={isSignupOpen}
                onClose={() => setIsSignupOpen(false)}
                onSwitchToLogin={() => setIsLoginOpen(true)}
            />
            <ForgotPasswordModal
                isOpen={isForgotOpen}
                onClose={() => setIsForgotOpen(false)}
                onSwitchToLogin={() => setIsLoginOpen(true)}
            />
        </>
    );
}