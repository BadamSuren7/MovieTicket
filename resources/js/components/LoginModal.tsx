import { useState } from "react";
import { useLang } from "../context/LanguageContext";
import { useAdmin } from "../context/AdminContext";

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSwitchToSignup: () => void;
    onSwitchToForgot: () => void;
    onLoginSuccess: () => void;
}

export default function LoginModal({
    isOpen, onClose, onSwitchToSignup, onSwitchToForgot, onLoginSuccess,
}: LoginModalProps) {
    const { t } = useLang();
    const { adminLogin } = useAdmin();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    if (!isOpen) return null;

    const handleLogin = () => {
        setError("");
        if (!email || !password) {
            setError(t("Please fill in all fields", "Бүх талбарыг бөглөнө үү"));
            return;
        }
        const isAdmin = adminLogin(email, password);
        if (isAdmin) {
            onClose();
            window.location.href = "/admin";
            return;
        }
        onLoginSuccess();
    };

    const handleClose = () => {
        setEmail(""); setPassword(""); setError("");
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
            onClick={handleClose}>
            <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-sm relative"
                onClick={(e) => e.stopPropagation()}>

                <button onClick={handleClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl cursor-pointer">✕</button>

                <h2 className="text-xl md:text-2xl font-bold text-center text-gray-800 mb-6">
                    {t("Login Form", "Нэвтрэх")}
                </h2>

                <div className="flex rounded-full border border-gray-200 mb-6 overflow-hidden">
                    <button className="flex-1 py-2 text-sm font-semibold rounded-full cursor-pointer text-white"
                        style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}>
                        {t("Login", "Нэвтрэх")}
                    </button>
                    <button onClick={() => { handleClose(); onSwitchToSignup(); }}
                        className="flex-1 py-2 text-sm font-semibold text-gray-500 hover:text-gray-700 cursor-pointer">
                        {t("Signup", "Бүртгүүлэх")}
                    </button>
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-4">
                        <p className="text-red-500 text-xs">{error}</p>
                    </div>
                )}

                <div className="bg-purple-50 border border-purple-100 rounded-xl px-4 py-2.5 mb-4">
                    <p className="text-purple-500 text-xs font-medium">
                        🛡️ Admin: admin@cinevault.com / admin123
                    </p>
                </div>

                <input type="email" placeholder={t("Email Address", "Имэйл хаяг")}
                    value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 mb-3 outline-none focus:border-pink-400" />

                <input type="password" placeholder={t("Password", "Нууц үг")}
                    value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 mb-2 outline-none focus:border-pink-400" />

                <div className="mb-5">
                    <button onClick={() => { handleClose(); onSwitchToForgot(); }}
                        className="text-sm text-pink-500 hover:text-pink-600 cursor-pointer">
                        {t("Forgot password?", "Нууц үг мартсан?")}
                    </button>
                </div>

                <button onClick={handleLogin}
                    className="w-full py-3 rounded-lg text-white font-semibold text-sm cursor-pointer hover:opacity-90 transition-opacity"
                    style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}>
                    {t("Login", "Нэвтрэх")}
                </button>

                <p className="text-center text-sm text-gray-500 mt-4">
                    {t("Not a member?", "Бүртгэлгүй юу?")}{" "}
                    <button onClick={() => { handleClose(); onSwitchToSignup(); }}
                        className="text-pink-500 hover:text-pink-600 font-medium cursor-pointer">
                        {t("Signup now", "Бүртгүүлэх")}
                    </button>
                </p>
            </div>
        </div>
    );
}