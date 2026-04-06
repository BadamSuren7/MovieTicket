import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Movie } from "../data/movies";
import MovieCard from "./MovieCard";

interface MovieRowProps {
    title: string;
    movies: Movie[];
}

export default function MovieRow({ title, movies }: MovieRowProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (dir: "left" | "right") => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: dir === "right" ? 300 : -300, behavior: "smooth" });
        }
    };

    return (
        <section className="px-4 md:px-10 py-8 md:py-10">
            <div className="flex items-center justify-between mb-4 md:mb-6">
                <h2 className="text-white text-xl md:text-2xl font-bold">{title}</h2>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => scroll("left")}
                        className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => scroll("right")}
                        className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div
                ref={scrollRef}
                className="flex gap-3 md:gap-6 overflow-x-auto pb-2"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
                {movies.map((movie) => (
                    <div key={movie.id} className="flex-shrink-0 w-40 sm:w-48 md:w-64">
                        <MovieCard movie={movie} />
                    </div>
                ))}
            </div>
        </section>
    );
}