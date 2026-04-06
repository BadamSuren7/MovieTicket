import { movies } from "../data/movies";
import MovieRow from "./MovieRow";
import { useLang } from "../context/LanguageContext";

export default function NowShowing() {
    const { t } = useLang();
    const nowShowing = movies.filter((m) => m.status === "now_showing");
    const comingSoon = movies.filter((m) => m.status === "coming_soon");

    return (
        <div className="bg-black">
            <MovieRow title={t("Now Showing", "Одоо үзүүлж байна")} movies={nowShowing} />
            <MovieRow title={t("Coming Soon", "Удахгүй гарах")} movies={comingSoon} />
        </div>
    );
}