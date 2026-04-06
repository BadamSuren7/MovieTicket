import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "EN" | "MN";

interface LanguageContextType {
    lang: Lang;
    toggleLang: () => void;
    t: (en: string, mn: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
    lang: "EN",
    toggleLang: () => {},
    t: (en) => en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
    // localStorage-аас уншиж эхлүүлнэ
    const [lang, setLang] = useState<Lang>(() => {
        try {
            const saved = localStorage.getItem("lang");
            return saved === "MN" ? "MN" : "EN";
        } catch {
            return "EN";
        }
    });

    const toggleLang = () => {
        setLang((prev) => {
            const next = prev === "EN" ? "MN" : "EN";
            // localStorage-д хадгална
            try { localStorage.setItem("lang", next); } catch {}
            return next;
        });
    };

    const t = (en: string, mn: string) => (lang === "EN" ? en : mn);

    return (
        <LanguageContext.Provider value={{ lang, toggleLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export const useLang = () => useContext(LanguageContext);