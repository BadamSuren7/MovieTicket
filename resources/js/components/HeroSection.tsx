import { CalendarDays, Clock, ArrowRight, Film } from "lucide-react";
import { useLang } from "../context/LanguageContext";

export default function HeroSection() {
    const { t } = useLang();

    return (
        <section
            className="relative w-full h-screen bg-cover bg-center bg-no-repeat overflow-hidden"
            style={{ backgroundImage: "url('/images/hero.jpg')" }}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="relative z-10 flex flex-col justify-end h-full pb-20 md:pb-40 px-6 md:pl-16 max-w-2xl">

                <div className="flex items-center gap-2 mb-3">
                    <Film className="text-pink-500 w-4 h-4" />
                    <span className="text-pink-500 text-xs md:text-sm font-semibold tracking-widest uppercase">
                        {t("Now Showing", "Одоо үзүүлж байна")}
                    </span>
                </div>

                <h1 className="text-white text-4xl md:text-6xl font-black leading-none mb-4 tracking-tight">
                    {t("Book Movie", "Кино тасалбар")}<br />
                    <span className="text-3xl md:text-5xl">
                        {t("Tickets Instantly", "Шууд захиалаарай")}
                    </span>
                </h1>

                <div className="flex flex-wrap items-center gap-3 text-gray-300 text-xs md:text-sm mb-4">
                    <div className="flex items-center gap-1">
                        <CalendarDays className="w-4 h-4 text-pink-400" />
                        <span>2025</span>
                    </div>
                    <span className="text-gray-600">•</span>
                    <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-pink-400" />
                        <span>2h 8m</span>
                    </div>
                    <span className="text-gray-600">•</span>
                    <span>{t("Action | Adventure | Sci-Fi", "Экшн | Адал явдал | Фантастик")}</span>
                </div>

                <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6 md:mb-8 max-w-sm">
                    {t(
                        "Browse movies, choose your seats, and confirm your booking in minutes. Fast, easy, and secure ticket reservation.",
                        "Кинонуудыг үзэж, суудлаа сонгоод хэдхэн минутын дотор захиалгаа баталгаажуулаарай. Хурдан, хялбар, найдвартай."
                    )}
                </p>

                
                <a
                    href="/movies"
                    className="flex items-center gap-2 text-white px-6 md:px-7 py-3 rounded-full w-fit text-sm font-semibold transition-all duration-200 hover:scale-105 cursor-pointer"
                    style={{ background: "linear-gradient(to right, #e8192c, #ec4899)" }}
                >
                    {t("Explore Movies", "Кинонуудыг үзэх")}
                    <ArrowRight className="w-4 h-4" />
                </a>
            </div>
        </section>
    );
}