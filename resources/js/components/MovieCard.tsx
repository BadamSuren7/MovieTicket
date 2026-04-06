import { Star, Heart } from "lucide-react";
import { Movie } from "../data/movies";
import { useFavorites } from "../context/FavoritesContext";
import { useLang } from "../context/LanguageContext";

interface MovieCardProps {
    movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
    const { toggleFavorite, isFavorite } = useFavorites();
    const { t } = useLang();
    const liked = isFavorite(movie.id);

    return (
        <a href={`/movie/${movie.id}`} className="block">
            <div className="bg-[#1a1a2e] rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer group">
                <div className="relative overflow-hidden">
                    <img
                        src={movie.image}
                        alt={movie.title}
                        className="w-full h-40 md:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button
                        onClick={(e) => { e.preventDefault(); toggleFavorite(movie); }}
                        className="absolute top-2 right-2 w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center transition-all cursor-pointer hover:scale-110"
                        style={{ background: liked ? "linear-gradient(to right, #e8192c, #ec4899)" : "rgba(0,0,0,0.5)" }}
                    >
                        <Heart className="w-3 h-3 md:w-4 md:h-4" style={{ color: "white", fill: liked ? "white" : "transparent" }} />
                    </button>
                    {movie.status === "coming_soon" && (
                        <div className="absolute top-2 left-2 bg-pink-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                            {t("Coming Soon", "Удахгүй")}
                        </div>
                    )}
                </div>
                <div className="p-3 md:p-4">
                    <h3 className="text-white font-semibold text-xs md:text-sm mb-1 line-clamp-2 min-h-[32px] md:min-h-[40px]">
                        {movie.title}
                    </h3>
                    <p className="text-gray-400 text-xs mb-3">
                        {movie.year} · {movie.genre}
                    </p>
                    <div className="flex items-center justify-between">
                        <button
                            className="text-white text-xs font-semibold px-3 md:px-5 py-1.5 md:py-2 rounded-full cursor-pointer hover:opacity-90 transition-opacity"
                            style={{ background: "linear-gradient(to right, #e8192c, #ec4899)" }}
                        >
                            {t("Buy Ticket", "Тасалбар")}
                        </button>
                        <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-pink-500 fill-pink-500" />
                            <span className="text-white text-xs font-medium">{movie.rating}</span>
                        </div>
                    </div>
                </div>
            </div>
        </a>
    );
}