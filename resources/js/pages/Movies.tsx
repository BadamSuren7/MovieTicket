import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { movies } from "../data/movies";
import MovieCard from "../components/MovieCard";
import { useLang } from "../context/LanguageContext";

export default function Movies() {
    const { t } = useLang();
    const nowShowing = movies.filter((m) => m.status === "now_showing");
    const comingSoon = movies.filter((m) => m.status === "coming_soon");

    return (
        <div className="bg-black min-h-screen">
            <Navbar />
            <div className="pt-24 md:pt-28 px-4 md:px-10 pb-16">

                {/* Now Showing */}
                <div className="mb-10 md:mb-12">
                    <h2 className="text-white text-xl md:text-2xl font-bold mb-4 md:mb-6">
                        {t("Now Showing", "Одоо үзүүлж байна")}
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                        {nowShowing.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                </div>

                {/* Coming Soon */}
                <div>
                    <h2 className="text-white text-xl md:text-2xl font-bold mb-4 md:mb-6">
                        {t("Coming Soon", "Удахгүй гарах")}
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                        {comingSoon.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                </div>

            </div>
            <Footer />
        </div>
    );
}