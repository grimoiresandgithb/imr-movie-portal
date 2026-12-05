/**
 * File: MovieForm.tsx
 * Author: Alyssa DaCosta
 * Date: December 4, 2026
 * This component displays a reusable form for adding and editing movies.
 * It receives an optional movie and save and cancel callbacks through props.
 * It manages controlled inputs for the movie title, actors, and release year.
 * It validates the input values and converts the actor names into an array.
 * The output is a themed movie entry form that passes validated data to the parent.
 */

"use client";

// Imports
import { useState } from "react";
import type { FormEvent } from "react";
import { Movie, MovieInput } from "@/types/movie";

// Props interface
interface MovieFormProps {
    movie?: Movie;
    onSave: (movie: MovieInput) => Promise<void>;
    onCancel: () => void;
}

// MovieForm component
const MovieForm = ({ movie, onSave, onCancel }: MovieFormProps) => {

    // Form state
    const [title, setTitle] = useState(movie?.title || "");
    const [actors, setActors] = useState(movie?.actors.join(", ") || "");
    const [releaseYear, setReleaseYear] = useState(movie ? String(movie.release_year) : "");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    // Determine form mode
    const isEditing = movie !== undefined;

    // Validate and submit movie information
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        // Process input values
        const actorList = actors
            .split(",")
            .map((actor) => actor.trim())
            .filter((actor) => actor !== "");

        const year = Number(releaseYear);

        // Validate movie title
        if (title.trim() === "") {
            setError("Please enter at least one actor.");
            return;
        }

        // Validate release year
        if (
            releaseYear.trim() === "" ||
            !Number.isInteger(year) ||
            year < 1888 ||
            year > 2100
        ) {
            setError("Please enter a valid release year between 1888 and 2100.");
            return;
        }

        // Prepare movie data
        const movieData: MovieInput = {
            title: title.trim(),
            actors: actorList,
            release_year: year,
        };

        // Save movie information
        setSaving(true);

        try {
            await onSave(movieData);
        } catch (error) {
            setError(
                error instanceof Error 
                    ? error.message
                    : "Unable to save the movie."
            );
        } finally {
            setSaving(false);
        }
    };

    // Display movie form
    return (
        <div className="bg-surface border border-primary rounded-car overflow-hidden mb-8">

            {/* Inventory management branding */}
            <div className="bg-primary text-background px-5 py-3 flex flex-wrap items-center justify-between gap-2">
                <p className="font-heading italic font-bold">
                    IMR.
                </p>

                <p className="font-retro text-xs font-bold">
                    INVENTORY MANAGEMENT 
                </p>
            </div>

            <div className="p-6">

                {/* Form heading */}
                <h2 className="font-heading text-2xl text-primary uppercase">
                    {isEditing ? "Edit Movie" : "Add to the Collection"}
                </h2>

                <p className="text-muted text-sm mt-2 mb-6">
                    {isEditing
                        ? "Update an existing title in the IMR video library."
                        : "REgister a new title in the IMR video library."}
                </p>

                {/* Movie entry form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                        {/* Movie title */}
                        <div>
                            <label 
                                htmlFor="movie-title"
                                className="block font-retro text-secondary text-sm uppercase mb-2"
                            >
                                Movie Title 
                            </label>

                            <input 
                                id="movie-title"
                                type="text"
                                value={title}
                                onChange={(event) => setTitle(event.target.value)}
                                required
                                disabled={saving}
                                className="w-full bg-background border border-border rounded-button px-4 py-3 focus:outline-none focus:border-secondary"
                            />
                        </div>

                        {/* Release year */}
                        <div>
                            <label 
                                htmlFor="release-year"
                                className="block font-retro text-secondary text-sm uppercase mb-2"
                            >
                                Release Year 
                            </label>

                            <input 
                                id="release-year"
                                type="number"
                                value={releaseYear}
                                onChange={(event) => setReleaseYear(event.target.value)}
                                min={1888}
                                max={2100}
                                step={1}
                                required
                                disabled={saving}
                                className="w-full bg-background border border-border rounded-button px-4 py-3 focus:outline-none focus:border-secondary"
                            />
                        </div>
                    </div>

                    {/* Actor names */}
                    <div>
                        <label 
                            htmlFor="movie-actors"
                            className="block font-retro text-secondary text-sm uppercase mb-2"
                        >
                            Starring 
                        </label>

                        <textarea
                            id="movie-actors"
                            value={actors}
                            onChange={(event) => setActors(event.target.value)}
                            rows={3}
                            required
                            disabled={saving}
                            placeholder="Actor One, Actor Two, Actor Three"
                            className="w-full, bg-background border border-border rounded-button px-4 py-3 focus:outline-none focus:border-secondary"
                        />

                        <p className="text-muted text-xs mt-2">
                            Separate actor names with commas.
                        </p>
                    </div>

                    {/* Validation and database errors */}
                    {error && (
                        <p className="text-danger text-sm" role="alert">
                            {error}
                        </p>
                    )}

                    {/* Form Actions */}
                    <div className="flex flex-wrap gap-3">

                        <button
                            type="submit"
                            disabled={saving}
                            className="bg-primary text-background font-heading uppercase text-sm rounded-button px-5 py-3 hover:shadow-glow-pink disabled:opacity-50"
                        >
                            {saving 
                                ? "Saving..."
                                : isEditing 
                                    ? "Save Changes"
                                    : "Add to Shelf"}
                        </button>

                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={saving}
                            className="border border-border text-muted font-retro uppercase text-sm rounded-button px-5 py-3 hover:text-foreground disabled:opacity-50"
                        >
                            Cancel 
                        </button>
                    </div>
                </form>
            </div>

            {/* VHS decoration */}
            <div className="vhs-strip" />
        </div>
    );
};

export default MovieForm;