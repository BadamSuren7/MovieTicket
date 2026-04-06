import { createContext, useContext, useState, ReactNode } from "react";
import { Movie } from "../data/movies";

interface FavoritesContextType {
    favorites: Movie[];
    toggleFavorite: (movie: Movie) => void;
    isFavorite: (id: number) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType>({
    favorites: [],
    toggleFavorite: () => {},
    isFavorite: () => false,
});

export function FavoritesProvider({ children }: { children: ReactNode }) {
    const [favorites, setFavorites] = useState<Movie[]>([]);

    const toggleFavorite = (movie: Movie) => {
        setFavorites((prev) =>
            prev.find((m) => m.id === movie.id)
                ? prev.filter((m) => m.id !== movie.id)
                : [...prev, movie]
        );
    };

    const isFavorite = (id: number) => favorites.some((m) => m.id === id);

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
}

export const useFavorites = () => useContext(FavoritesContext);