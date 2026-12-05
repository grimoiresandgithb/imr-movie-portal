/**
 * File: MovieList.tsx
 * Author: Alyssa DaCosta
 * Date: December 4, 2026
 * This component displays the collection of movies in the IMR portal.
 * It receives an array of movie objects through props.
 * It uses map to render a MovieCard for every movie in the collection.
 * It displays an empty collection message when no movies are available.
 * The output is a responsive grid of VHS movie cards
 */

// Imports
import { Movie } from "@/types/movie";
import MovieCard from "./MovieCard";

// Props interface
interface MovieListProps {
    movies: Movie[];
    isAdmin: boolean;
    onEdit: (movie: Movie) => void;
    onDelete: (movie: Movie) => void;
}

// MovieList component
const MovieList = ({ movies, isAdmin, onEdit, onDelete }: MovieListProps) => {

    // Empty collection message
    if (movies.length === 0) {
        return (
            <div className="bg-surface border border-border rounded-card p-10 text-center">

                <p className="font-retro text-secondary uppercase tracking-widest">
                    Empty Shelves 
                </p>

                <p className="text-muted mt-3">
                    There are currently no movies in the collection.
                </p>
            </div>
        );
    }

    // Movie card grid
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {movies.map((movie, index) => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                    index={index}
                    isAdmin={isAdmin}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
};

export default MovieList;