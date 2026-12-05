/**
 * File: MovieCard.tsx
 * Author: Alyssa DaCosta
 * Date: December 3, 2026
 * This component displays an individual movie from the IMR collection.
 * It receives a movie object and its position in the collection through props
 * It selects a neon colour based on the position of the movie.
 * It displays the movie title, release year and list of actors.
 * The output is a movie card styled to resemble a retro VHS rental case
 */

// Imports
import { Movie } from "@/types/movie";

// Props interface
interface MovieCardProps {
    movie: Movie;
    index: number;
    isAdmin: boolean;
    onEdit: (movie: Movie) => void;
    onDelete: (movie: Movie) => void;
}

// Neon colour combinations
const colours = [
    {
        text: "text-neon-pink",
        background: "bg-neon-pink",
        border: "border-neon-pink",
    },
    {
        text: "text-neon-cyan",
        background: "bg-neon-cyan",
        border: "border-neon-cyan",
    },
    {
        text: "text-neon-purple",
        background: "bg-neon-purple",
        border: "border-neon-purple",
    },
    {
        text: "text-neon-yellow",
        background: "bg-neon-yellow",
        border: "border-neon-yellow",
    },
    {
        text: "text-neon-blue",
        background: "bg-neon-blue",
        border: "border-neon-blue",
    },
];

// MovieCard component
const MovieCard = ({ movie, index, isAdmin, onEdit, onDelete }: MovieCardProps) => {

    // Select the card colour
    const colour = colours[index % colours.length];

    return (
        <article className={`bg-surface border ${colour.border} rounded-card overflow-hidden flex flex-col`}>

            {/* VHS case branding */}
            <div className={`${colour.background} text-background px-4 py-2 flex items-center justify-between`}>

                <p className="font-heading italic font-bold">
                    IMR.
                </p>

                <p className="font-retro text-cs font-bold">
                    VHS • SP 
                </p>
            </div>

            {/* Movie information */}
            <div className="p-5 flex-1 flex flex-col">

                {/* Release year and catalogue number */}
                <p className={`font-retro text-xs tracking-widest ${colour.text}`}>
                    {movie.release_year} / VOL. {movie.id}
                </p>

                {/* Movie title */}
                <h2 className="font-heading text0xl mt-3 min-h-16">
                    {movie.title}
                </h2>

                {/* Decorative VHS cassette */}
                <div 
                    className={`vhs-cassette ${colour.text} my-5`}
                    aria-hidden="true"
                >
                    <div className="vhs-window">
                        <div className="vhs-reel" />
                        <div className="vhs-reel" />
                    </div>

                    <div className="vhs-label">
                        <span>IMR VIDEO</span>
                    </div>
                </div>

                {/* Movie actors */}
                <div className="flex-1">
                    <p className={`font-retro text-xs tracking-widest ${colour.text} mb-3`}>
                        STARRING 
                    </p>

                    <ul className="text-muted text-sm space-y-1">
                        {movie.actors.map((actor, actorIndex) => (
                            <li key={actorIndex}>
                                {actor}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Administrator movie management actions */}
                {isAdmin && (
                    <div className="flex flex-wrap gap-2 border-t border-border mt-5 pt-4">

                        <button
                            onClick={() => onEdit(movie)}
                            className="border border-secondary text-secondary font-retro uppercase text-xs rounded-button px-3 py-2 hover:shadow-glow-cyan"
                        >
                            Edit 
                        </button>

                        <button 
                            onClick={() => onDelete(movie)}
                            className="border border-danger text-danger font-retro uppercase text-xs rounded-button px-3 py-2 hover:bg-danger hover:text-background"
                        >
                            Remove 
                        </button> 
                    </div>
                )}
            </div>

            {/* Signature VHS stripe */}
            <div className="vhs-strips" />
        </article>
    );
};

export default MovieCard;