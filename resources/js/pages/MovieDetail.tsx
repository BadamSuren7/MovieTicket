import { useState, useRef } from "react";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import Footer from "../components/Footer";
import { movies } from "../data/movies";
import { Star, Clock, CalendarDays, Play, Heart, Film, ChevronLeft, ChevronRight } from "lucide-react";
import { useFavorites } from "../context/FavoritesContext";
import { useLang } from "../context/LanguageContext";

const cast = [
    { name: "Tom Holland", role: "Spider-Man", image: "/images/character/TomHolland.png" },
    { name: "Zendaya", role: "MJ", image: "/images/character/Zendaya.png" },
    { name: "Benedict Cumberbatch", role: "Doctor Strange", image: "/images/character/BenedictCumberbatch.png" },
    { name: "Robert Downey Jr.", role: "Iron Man", image: "/images/character/RobertDowneyJr..png" },
    { name: "Chris Hemsworth", role: "Thor", image: "/images/character/ChrisHemsworth.png" },
    { name: "Robert Pattinson", role: "Batman", image: "/images/character/RobertPattinson.png" },
    { name: "Steve Carell", role: "Gru", image: "/images/character/SteveCarell.png" },
];

const dates = [
    { day: "Tue", dayMn: "Мя", date: 15 },
    { day: "Wed", dayMn: "Лх", date: 16 },
    { day: "Thu", dayMn: "Пү", date: 17 },
    { day: "Fri", dayMn: "Ба", date: 18 },
    { day: "Sat", dayMn: "Бя", date: 19 },
    { day: "Sun", dayMn: "Ня", date: 20 },
];

interface Props {
    movieId?: number;
}

export default function MovieDetail({ movieId }: Props) {
    const [selectedDate, setSelectedDate] = useState(1);
    const castRef = useRef<HTMLDivElement>(null);
    const { t, lang } = useLang();

    const movie = movies.find((m) => m.id === movieId) ?? movies[0];
    const { toggleFavorite, isFavorite } = useFavorites();
    const liked = isFavorite(movie.id);

    const relatedMovies = movies
        .filter((m) => m.id !== movie.id && m.status === movie.status)
        .slice(0, 4);

    return (
        <div className="bg-black min-h-screen">
            <Navbar />

            <div className="pt-20 md:pt-24 px-4 md:px-16 pb-16">

                {/* Кино мэдээлэл */}
                <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start mb-10 md:mb-16">

                    {/* Poster */}
                    <div className="flex-shrink-0 w-full md:w-auto flex justify-center md:block">
                        <img
                            src={movie.poster}
                            alt={movie.title}
                            className="w-48 h-64 md:w-64 md:h-80 object-cover rounded-xl"
                            onError={(e) => {
                                (e.target as HTMLImageElement).src =
                                    "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300";
                            }}
                        />
                    </div>

                    {/* Мэдээлэл */}
                    <div className="flex-1 pt-0 md:pt-4">
                        <div className="flex items-center gap-2 mb-3">
                            <Film className="w-4 h-4 text-pink-500" />
                            <p className="text-pink-500 text-sm font-semibold tracking-widest">
                                {t("ENGLISH", "АНГЛИ")}
                            </p>
                        </div>

                        <h1 className="text-white text-3xl md:text-5xl font-black leading-tight mb-4">
                            {movie.title}
                        </h1>

                        <div className="flex items-center gap-2 mb-4">
                            <Star className="w-4 h-4 text-pink-500 fill-pink-500" />
                            <span className="text-pink-500 text-sm font-semibold">
                                {movie.rating} IMDb {t("Rating", "Үнэлгээ")}
                            </span>
                        </div>

                        <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-lg">
                            {movie.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 text-gray-300 text-sm mb-6 md:mb-8">
                            <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4 text-pink-400" />
                                <span>{movie.duration}</span>
                            </div>
                            <span className="text-gray-600">·</span>
                            <span>{movie.genre}</span>
                            <span className="text-gray-600">·</span>
                            <div className="flex items-center gap-1">
                                <CalendarDays className="w-4 h-4 text-pink-400" />
                                <span>{movie.year}</span>
                            </div>
                        </div>

                        {/* Товчнууд */}
                        <div className="flex flex-wrap items-center gap-3">
                            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 md:px-6 py-2.5 md:py-3 rounded-full text-sm font-medium transition-colors cursor-pointer">
                                <Play className="w-4 h-4" />
                                {t("Watch Trailer", "Трейлер үзэх")}
                            </button>
                            <a
                                href="/seat-selection"
                                className="text-white px-6 md:px-8 py-2.5 md:py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                                style={{ background: "linear-gradient(to right, #e8192c, #ec4899)" }}
                            >
                                {t("Buy Tickets", "Тасалбар авах")}
                            </a>
                            <button
                                onClick={() => toggleFavorite(movie)}
                                className="w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer hover:scale-110"
                                style={liked
                                    ? { background: "linear-gradient(to right, #e8192c, #ec4899)" }
                                    : { background: "rgba(255,255,255,0.1)" }
                                }
                            >
                                <Heart className="w-4 h-4" style={{ color: "white", fill: liked ? "white" : "transparent" }} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Cast — scroll-тай */}
                <div className="mb-10 md:mb-16">
                    <div className="flex items-center justify-between mb-4 md:mb-6">
                        <h2 className="text-white text-lg md:text-xl font-bold">
                            {t("Your Favorite Cast", "Дуртай дүрүүд")}
                        </h2>
                        <div className="flex gap-2">
                            <button
                                onClick={() => castRef.current?.scrollBy({ left: -250, behavior: "smooth" })}
                                className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => castRef.current?.scrollBy({ left: 250, behavior: "smooth" })}
                                className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                    <div
                        ref={castRef}
                        className="flex gap-5 md:gap-8 overflow-x-auto pb-2"
                        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    >
                        {cast.map((person, i) => (
                            <div key={i} className="text-center flex-shrink-0">
                                <img
                                    src={person.image}
                                    alt={person.name}
                                    className="w-14 h-14 md:w-20 md:h-20 rounded-full object-cover mx-auto mb-2 border-2 border-white/20"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src =
                                            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100";
                                    }}
                                />
                                <p className="text-white text-xs font-medium w-16 md:w-20 truncate">{person.name}</p>
                                <p className="text-gray-500 text-xs">{person.role}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Choose Date */}
                <div className="bg-[#1a0a0f] border border-white/10 rounded-2xl p-5 md:p-8 mb-10 md:mb-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="flex-1 w-full">
                        <h2 className="text-white text-lg md:text-xl font-bold mb-4 md:mb-6">
                            {t("Choose Date", "Огноо сонгох")}
                        </h2>
                        <div className="flex items-center gap-2 md:gap-3 overflow-x-auto pb-1"
                            style={{ scrollbarWidth: "none" }}>
                            <button className="text-white hover:text-pink-400 text-lg cursor-pointer flex-shrink-0">‹</button>
                            {dates.map((d, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedDate(i)}
                                    className="w-12 h-14 md:w-14 md:h-16 rounded-xl flex flex-col items-center justify-center text-sm cursor-pointer transition-all flex-shrink-0"
                                    style={selectedDate === i
                                        ? { background: "linear-gradient(to bottom, #e8192c, #ec4899)", color: "white" }
                                        : { background: "rgba(255,255,255,0.05)", color: "#9ca3af" }
                                    }
                                >
                                    <span className="text-xs">{lang === "MN" ? d.dayMn : d.day}</span>
                                    <span className="text-base md:text-lg font-bold">{d.date}</span>
                                </button>
                            ))}
                            <button className="text-white hover:text-pink-400 text-lg cursor-pointer flex-shrink-0">›</button>
                        </div>
                    </div>
                    <a
                        href="/seat-selection"
                        className="text-white font-semibold px-8 md:px-12 py-3 md:py-4 rounded-full hover:opacity-90 transition-opacity cursor-pointer w-full md:w-auto text-center"
                        style={{ background: "linear-gradient(to right, #e8192c, #ec4899)" }}
                    >
                        {t("Book Now", "Захиалах")}
                    </a>
                </div>

                {/* You May Also Like */}
                <div>
                    <div className="flex items-center justify-between mb-4 md:mb-6">
                        <h2 className="text-white text-lg md:text-xl font-bold">
                            {t("You May Also Like", "Танд таалагдаж болох")}
                        </h2>
                        <a href="/movies" className="text-gray-400 hover:text-white text-sm transition-colors">
                            {t("View All", "Бүгдийг харах")} →
                        </a>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                        {relatedMovies.map((m) => (
                            <MovieCard key={m.id} movie={m} />
                        ))}
                    </div>
                </div>

            </div>
            <Footer />
        </div>
    );
}