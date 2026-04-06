import { useState } from "react";
import { useLang } from "../context/LanguageContext";

interface ForgotPasswordModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSwitchToLogin: () => void;
}

export default function ForgotPasswordModal({ isOpen, onClose, onSwitchToLogin }: ForgotPasswordModalProps) {
    const { t } = useLang();
    const [step, setStep] = useState<"email" | "code" | "success">("email");
    const [email, setEmail] = useState("");
    const [code, setCode] = useState(["", "", "", "", "", ""]);
    const [generatedCode, setGeneratedCode] = useState("");

    if (!isOpen) return null;

    const handleSendCode = () => {
        const newCode = Math.floor(100000 + Math.random() * 900000).toString();
        setGeneratedCode(newCode);
        alert(`${t("Your code:", "Таны код:")} ${newCode}`);
        setStep("code");
    };

    const handleCodeChange = (index: number, value: string) => {
        if (value.length > 1) return;
        const newCode = [...code];
        newCode[index] = value;
        setCode(newCode);
        if (value && index < 5) document.getElementById(`code-${index + 1}`)?.focus();
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === "Backspace" && !code[index] && index > 0)
            document.getElementById(`code-${index - 1}`)?.focus();
    };

    const handleVerify = () => {
        if (code.join("") === generatedCode) {
            setStep("success");
        } else {
            alert(t("Wrong code! Try again.", "Код буруу байна! Дахин оруулна уу."));
            setCode(["", "", "", "", "", ""]);
            document.getElementById("code-0")?.focus();
        }
    };

    const handleClose = () => {
        setStep("email");
        setEmail("");
        setCode(["", "", "", "", "", ""]);
        setGeneratedCode("");
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4" onClick={handleClose}>
            <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-sm relative" onClick={(e) => e.stopPropagation()}>
                <button onClick={handleClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl cursor-pointer">✕</button>

                {/* Email алхам */}
                {step === "email" && (
                    <div>
                        <div className="text-center mb-6">
                            <div className="text-4xl mb-3">🔑</div>
                            <h2 className="text-xl md:text-2xl font-bold text-gray-800">
                                {t("Forgot Password", "Нууц үг мартсан")}
                            </h2>
                            <p className="text-sm text-gray-500 mt-2">
                                {t("Enter your registered email", "Бүртгэлтэй имэйлээ оруулна уу")}
                            </p>
                        </div>
                        <input type="email"
                            placeholder={t("Email Address", "Имэйл хаяг")}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 mb-5 outline-none focus:border-pink-400" />
                        <button onClick={handleSendCode} disabled={!email}
                            className="w-full py-3 rounded-lg text-white font-semibold text-sm cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-40"
                            style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}>
                            {t("Send Code", "Код илгээх")}
                        </button>
                        <p className="text-center text-sm text-gray-500 mt-4">
                            <button onClick={() => { handleClose(); onSwitchToLogin(); }}
                                className="text-pink-500 hover:text-pink-600 font-medium cursor-pointer">
                                ← {t("Back to Login", "Нэвтрэх рүү буцах")}
                            </button>
                        </p>
                    </div>
                )}

                {/* Код алхам */}
                {step === "code" && (
                    <div>
                        <div className="text-center mb-6">
                            <div className="text-4xl mb-3">📧</div>
                            <h2 className="text-xl md:text-2xl font-bold text-gray-800">
                                {t("Enter Code", "Код оруулах")}
                            </h2>
                            <p className="text-sm text-gray-500 mt-2">
                                <span className="font-medium text-gray-700">{email}</span>
                                <br />
                                {t("Enter the 6-digit code sent to your email", "руу илгээсэн 6 оронтой кодыг оруулна уу")}
                            </p>
                        </div>
                        <div className="flex gap-2 justify-center mb-6">
                            {code.map((digit, index) => (
                                <input key={index} id={`code-${index}`}
                                    type="text" inputMode="numeric" maxLength={1} value={digit}
                                    onChange={(e) => handleCodeChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    className="w-10 h-11 md:w-11 md:h-12 text-center text-lg font-bold border-2 border-gray-200 rounded-lg outline-none focus:border-pink-400 text-gray-800" />
                            ))}
                        </div>
                        <button onClick={handleVerify} disabled={code.join("").length !== 6}
                            className="w-full py-3 rounded-lg text-white font-semibold text-sm cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-40"
                            style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}>
                            {t("Verify Code", "Код шалгах")}
                        </button>
                        <p className="text-center text-sm text-gray-500 mt-4">
                            {t("Didn't receive code?", "Код ирээгүй юу?")}{" "}
                            <button onClick={handleSendCode}
                                className="text-pink-500 hover:text-pink-600 font-medium cursor-pointer">
                                {t("Resend", "Дахин илгээх")}
                            </button>
                        </p>
                    </div>
                )}

                {/* Амжилттай алхам */}
                {step === "success" && (
                    <div className="text-center py-4">
                        <div className="text-5xl mb-4">✅</div>
                        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
                            {t("Verified!", "Баталгаажлаа!")}
                        </h2>
                        <p className="text-sm text-gray-500 mb-6">
                            {t("Code verified successfully.", "Код амжилттай баталгаажлаа.")}
                            <br />
                            {t("You can now set a new password.", "Шинэ нууц үг тохируулах боломжтой.")}
                        </p>
                        <input type="password" placeholder={t("New Password", "Шинэ нууц үг")}
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 mb-3 outline-none focus:border-pink-400" />
                        <input type="password" placeholder={t("Confirm New Password", "Нууц үг давтах")}
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 mb-5 outline-none focus:border-pink-400" />
                        <button onClick={() => { handleClose(); onSwitchToLogin(); }}
                            className="w-full py-3 rounded-lg text-white font-semibold text-sm cursor-pointer hover:opacity-90 transition-opacity"
                            style={{ background: "linear-gradient(to right, #c026d3, #ec4899)" }}>
                            {t("Save & Login", "Хадгалж нэвтрэх")}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}