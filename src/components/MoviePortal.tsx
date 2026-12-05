/**
 * File: MoviePortal.tsx
 * Author: Alyssa DaCosta
 * Date: December 3, 2026
 * This component manages the main movie portal and authentication state.
 * It does not receive any props and uses the shared Supabase client.
 * It listens for authentication changes and stores the current session.
 * It provides a logout function for authenticated users.
 * The output is either the login form or the authenticated movie library.
 */

"use client";

// Imports
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import LoginForm from "./LoginForm";
import { Movie, MovieInput } from "@/types/movie";
import MovieList from "./MovieList";
import MovieForm from "./MovieForm";

// MoviePortal component
const MoviePortal = () => {

    // Authentication state
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Movie state
    const [movies, setMovies] = useState<Movie[]>([]);
    const [moviesLoading, setMoviesLoading] = useState(true);
    const [movieError, setMovieError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
    const [successMessage, setSuccessMessage] = useState("");

    const isAdmin = session?.user.app_metadata.role === "admin";

    const sortedMovies = [...movies].sort((first, second) => first.title.localeCompare(second.title));

    // Listen for authentication changes
    useEffect(() => {
        const { data } = supabase.auth.onAuthStateChange(
            (_event, currentSession) => {
                setSession(currentSession);
                if (!currentSession) {
                    setMovies([]);
                    setMoviesLoading(true);
                    setMovieError("");
                }
                setLoading(false);
            }
        );

        return () => {
            data.subscription.unsubscribe();
        };
    }, []);

    // Retrieve movies when a user is authenticated
    useEffect(() => {
        if (!session) return;

        let active = true;

        const loadMovies = async () => {
            setMoviesLoading(true);
            setMovieError("");

            const { data, error } = await supabase
                .from("movies")
                .select("*")
                .order("title");

            if (!active) return;

            if (error) {
                setMovieError(error.message);
                setMovies([]);
            } else {
                setMovies(data);
            }

            setMoviesLoading(false);
        };

        loadMovies();

        return () => {
            active = false;
        }
    }, [session]);

    // Handle logout
    const handleLogout = async () => {
        setError("");

        const { error } = await supabase.auth.signOut({
            scope: "local",
        });

        if (error) {
            setError(error.message);
        } else {
            setShowForm(false);
            setEditingMovie(null);
            setSuccessMessage("");
        }
    };

    // Open form for adding a movie
    const handleAddMovie = () => {
        setEditingMovie(null);
        setSuccessMessage("");
        setShowForm(true);
    };

    // Open form for editing a movie
    const handleEditMovie = (movie: Movie) => {
        setEditingMovie(movie);
        setSuccessMessage("");
        setShowForm(true);
    };

    // Close movie form
    const handleCancelForm = () => {
        setShowForm(false);
        setEditingMovie(null);
    };

    // Save a new or existing movie
    const handleSaveMovie = async (movieData: MovieInput) => {

        // Verify administrator access
        if (!isAdmin) throw new Error("Administrator access is required.");

        if (editingMovie) {

            // Update existing movie
            const { data, error } = await supabase
                .from("movies")
                .update(movieData)
                .eq("id", editingMovie.id)
                .select()
                .single();

            if (error) throw new Error(error.message);

            // Update movie state
            setMovies((currentMovies) => 
                currentMovies.map((movie) => 
                    movie.id === data.id ? data : movie 
                )
            );

            setSuccessMessage("Movie updated successfully.");
        } else {

            // Insert new movie
            const { data, error } = await supabase
                .from("movies")
                .insert(movieData)
                .select()
                .single();

            if (error) throw new Error(error.message);

            // Add the new movie to state 
            setMovies((currentMovies) => [...currentMovies, data]);

            setSuccessMessage("New movie added to the shelf.");
        }

        // Close the form after a successful save
        setShowForm(false);
        setEditingMovie(null);
    };

    // Delete a movie from the collection
    const handleDeleteMovie = async (movie: Movie) => {

        // Verify administrator access
        if (!isAdmin) return;

        // Confirm deletion
        const confirmed = window.confirm(`Remove "${movie.title}" from the collection?`);

        if (!confirmed) return;

        setSuccessMessage("");

        // Delete the movie from Supabase 
        const { error }  = await supabase
            .from("movies")
            .delete()
            .eq("id", movie.id)
            .select()
            .single();

        if (error) {
            window.alert(error.message);
            return;
        }

        // Remove the movie from local state
        setMovies((currentMovies) => currentMovies.filter((item) => item.id !== movie.id));

        // Close the form if the deleted movie was being edited
        if (editingMovie?.id === movie.id) handleCancelForm();

        setSuccessMessage("Movie removed from the shelf");
    }

    // Display loading message
    if (loading) {
        return (
            <main className="px-6 py-16 text-center">
                <p className="font-retro text-secondary">
                    Loading...
                </p>
            </main>
        );
    }

    // Display login form for unauthenticated users
    if (!session) {
        return (
            <main className="px-6 py-16">
                <LoginForm />
            </main>
        );
    }

    // Display authenticated movie library
    return (
        <main className="max-w-6xl mx-auto px-6 py-12">

            {/* Library heading */}
            <div className="flex flex-wrap items-start justify-between gap-6">

                <div>
                    <p className="font-retro text-secondary text-sm tracking-widest uppercase">
                        The Collection
                    </p>

                    <h1 className="text-4xl md:text-5xl font-heading uppercase neon-text-pink mt-3">
                        Movie Library 
                    </h1>

                    <p className="text-muted mt-4">
                        {isAdmin
                            ? "Manage the IMR movie collection."
                            : "Explore the IMR movie collection."}
                    </p>

                    <div className="vhs-stripe w-48 mt-6" />
                </div>

                {/* Account information */}
                <div 
                    className={`bg-surface border rounded-card p-4 ${
                        isAdmin
                            ? "border-primary shadow-glow-pink"
                            : "border-border"
                    }`}
                >
                    {/* Account role */}
                    <p 
                        className={`font-retro text-xs uppercase ${
                            isAdmin ? "text-primary" : "text-success"
                        }`}
                    >
                        {isAdmin ? "Administrator Connected" : "Member Connected"}
                    </p>

                    <p className="text-muted text-sm mt-2 break-all">
                        {session.user.email}
                    </p>

                    <button 
                        onClick={handleLogout}
                        className="mt-4 border border-secondary text-secondary font-retro text-sm uppercase rounded-button px-4 py-2 hover:shadow-glow-cyan"
                    >
                        Sign Out 
                    </button>

                    {error && (
                        <p className="text-danger text-sm mt-2" role="alert">
                            {error}
                        </p>
                    )}
                </div>
            </div>

            {/* Movie collection */}
            <section className="mt-10">

                {/* Collection heading and management actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

                    <h2 className="font-heading text-2xl uppercase">
                        Browse the Shelves 
                    </h2>

                    <div className="flex flex-wraps items-center gap-4">

                        <p className="font-retro text-secondary text-sm tracking-widest">
                            {movies.length} TITLES 
                        </p>

                        {isAdmin && !showForm && (
                            <button 
                                onClick={handleAddMovie}
                                className="bg-primary text-background font-heading uppercase text-sm rounded-button px-4 py-3 hover:shadow-glow-pink"
                            >
                                + Add to Shelf 
                            </button>
                        )}
                    </div>
                </div>

                {/* Movie management form */}
                {isAdmin && showForm && (
                    <MovieForm
                        key={editingMovie ? editingMovie.id : "new"}
                        movie={editingMovie || undefined}
                        onSave={handleSaveMovie}
                        onCancel={handleCancelForm}
                    />
                )}

                {/* Success message */}
                {successMessage && (
                    <p className="bg-surface border border-success text-success rounded-button p-4 mb-6 font-retro text-sm" role="status">
                        {successMessage}
                    </p>
                )}

                {/* Loading message */}
                {moviesLoading && (
                    <p className="font-retro text-secondary">
                        Loading the collection... 
                    </p>
                )}

                {/* Database error */}
                {movieError && (
                    <p className="text-danger"role="alert">
                        {movieError}
                    </p>
                )}

                {/* Movie collection */}
                {!moviesLoading && !movieError && (
                    <MovieList 
                        movies={sortedMovies}
                        isAdmin={isAdmin}
                        onEdit={handleEditMovie}
                        onDelete={handleDeleteMovie}    
                    />
                )}
            </section>
            
        </main>
    );
};

export default MoviePortal;
