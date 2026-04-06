import { useLang } from "../context/LanguageContext";

interface SignupModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSwitchToLogin: () => void;
}

export default function SignupModal({ isOpen, onClose, onSwitchToLogin }: SignupModalProps) {
    const { t } = useLang();
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4" onClick={onClose}>
            <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-sm relative" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl cursor-pointer">✕</button>

                <h2 className="text-xl md:text-2xl font-bold text-center text-gray-800 mb-6">
                    {t("Create Account", "Бүртгүүлэх")}
                </h2>

                <div className="flex rounded-full border border-gray-200 mb-6 overflow-hidden">
                    <button onClick={() => { onClose(); onSwitchToLogin(); }}
                        className="flex-1 py-2 text-sm font-semibold text-gray-500 hover:text-gray-700 cursor-pointer">
                        {t("Login", "Нэвтрэх")}
                    </button>
                    <button className="flex-1 py-2 text-sm font-semibold rounded-full cursor-pointer text-white"
                        style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}>
                        {t("Signup", "Бүртгүүлэх")}
                    </button>
                </div>

                <input type="text" placeholder={t("Full Name", "Бүтэн нэр")}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 mb-3 outline-none focus:border-pink-400" />
                <input type="email" placeholder={t("Email Address", "Имэйл хаяг")}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 mb-3 outline-none focus:border-pink-400" />
                <input type="password" placeholder={t("Password", "Нууц үг")}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 mb-3 outline-none focus:border-pink-400" />
                <input type="password" placeholder={t("Confirm Password", "Нууц үг давтах")}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 mb-5 outline-none focus:border-pink-400" />

                <button className="w-full py-3 rounded-lg text-white font-semibold text-sm cursor-pointer hover:opacity-90 transition-opacity"
                    style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}>
                    {t("Create Account", "Бүртгүүлэх")}
                </button>

                <p className="text-center text-sm text-gray-500 mt-4">
                    {t("Already a member?", "Бүртгэлтэй юу?")}{" "}
                    <button onClick={() => { onClose(); onSwitchToLogin(); }}
                        className="text-pink-500 hover:text-pink-600 font-medium cursor-pointer">
                        {t("Login here", "Нэвтрэх")}
                    </button>
                </p>
            </div>
        </div>
    );
}