import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MovieCard from "../components/MovieCard";
import { useFavorites } from "../context/FavoritesContext";
import { useLang } from "../context/LanguageContext";
import { Heart } from "lucide-react";

export default function Favorites() {
    const { favorites } = useFavorites();
    const { t } = useLang();

    return (
        <div className="bg-black min-h-screen">
            <Navbar />

            <div className="pt-24 md:pt-28 px-4 md:px-10 pb-16">

                {/* Гарчиг */}
                <div className="flex items-center gap-3 mb-6 md:mb-8">
                    <div
                        className="w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: "linear-gradient(to right, #e8192c, #ec4899)" }}
                    >
                        <Heart className="w-4 h-4 md:w-5 md:h-5 text-white fill-white" />
                    </div>
                    <div>
                        <h1 className="text-white text-xl md:text-2xl font-bold">
                            {t("My Favorites", "Дуртай кинонууд")}
                        </h1>
                        <p className="text-gray-400 text-sm">
                            {favorites.length} {t("movies saved", "кино хадгалагдсан")}
                        </p>
                    </div>
                </div>

                {/* Хоосон үед */}
                {favorites.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 md:py-32 text-center px-4">
                        <div
                            className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-6"
                            style={{ background: "rgba(236,72,153,0.1)" }}
                        >
                            <Heart className="w-8 h-8 md:w-10 md:h-10 text-pink-400" />
                        </div>
                        <h2 className="text-white text-lg md:text-xl font-bold mb-2">
                            {t("No favorites yet", "Дуртай кино алга байна")}
                        </h2>
                        <p className="text-gray-400 text-sm mb-8 max-w-xs">
                            {t(
                                "Press the heart icon on any movie to save it here",
                                "Кино дээрх зүрх товч дарж дуртай киноо хадгалаарай"
                            )}
                        </p>
                        <a
                            href="/movies"
                            className="text-white px-8 py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                            style={{ background: "linear-gradient(to right, #e8192c, #ec4899)" }}
                        >
                            {t("Browse Movies", "Кинонуудыг үзэх")}
                        </a>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                        {favorites.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
}