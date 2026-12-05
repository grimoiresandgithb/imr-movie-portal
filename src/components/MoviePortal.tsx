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
import { Movie } from "@/types/movies";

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

    const isAdmin = session?.user.app_metadata.role === "admin";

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

        if (error) setError(error.message);
    };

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

            {/* Temporary movie database preview */}
            <section className="mt-10">

                {moviesLoading && (
                    <p className="font-retro text-secondary">
                        Loading the collection... 
                    </p>
                )}

                {movieError && (
                    <p className="text-danger" role="alert">
                        {movieError}
                    </p>
                )}

                {!moviesLoading && !movieError && (
                    <div>
                        <p className="font-retro text-secondary mb-4">
                            {movies.length} movies in the collection 
                        </p>

                        <div className="space-y-3">
                            {movies.map((movie) => (
                                <div 
                                    key={movie.id}
                                    className="bg-surface border border-border rounded-card p-4"
                                >
                                    <h2 className="text-lg text-primary">
                                        {movie.title}
                                    </h2>

                                    <p className="font-retro text-secondary text-sm">
                                        {movie.release_year}
                                    </p>

                                    <p className="text-muted text-sm mt-2">
                                        {movie.actors.join(", ")}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
};

export default MoviePortal;
