/**
 * File: LoginForm.tsx
 * Author: Alyssa DaCosta
 * Date: December 3, 2026
 * This component displays the login form for the IMR portal
 * It receives email and password values through controlled inputs.
 * It sends credentials to Supabase for authentication.
 * It displays an error message if authentication fails.
 * The output is a themed login panel for accessing the movie collection.
 */

"use client";

// Imports
import { useState } from "react";
import type { FormEvent } from "react";
import { supabase } from "@/lib/supabase";

// LoginForm component
const LoginForm = () => {
    // Form state
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Handle login
    const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        const { error } = await supabase.auth.signInWithPassword({
            email, 
            password,
        });

        if (error) {
            setError(error.message);
        }

        setLoading(false);
    };

    return (
        <div className="max-w-md mx-auto bg-surface border border-primary rounded-card shadow-glow-pink p-8">

            {/* Login heading */}
            <div className="text-center mb-8">
                <p className="font-retro text-secondary text-xs tracking-widest uppercase">
                    IMR Video Club
                </p>

                <h1 className="font-heading text-3xl neon-text-pink uppercase mt-3">
                    Members Only 
                </h1>

                <p className="text-muted text-sm mt-4">
                    Sign in to access the movie collection.
                </p>
            </div>

            {/* Login form */}
            <form onSubmit={handleLogin} className="space-y-5">

                {/* Email input */}
                <div>
                    <label
                        htmlFor="email"
                        className="block font-retro text-secondary text-sm uppercase mb-2"
                    >
                        Email address 
                    </label>

                    <input 
                        id="email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        autoComplete="email"
                        required
                        className="w-full bg-background border border-border rounded-button px-4 py-3 focus:outline-none focus:border-secondary"
                    />
                </div>

                {/* Password input */}
                <div>
                    <label 
                        htmlFor="password"
                        className="block font-retro text-secondary text-sm uppercase mb-2"
                    >
                        Password 
                    </label>

                    <input 
                        id="password"
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        autoComplete="current-password"
                        required
                        className="w-full bg-background border border-border rounded-button px-4 py-3 focus:outline-none focus:border-secondary"
                    />
                </div>

                {/* Authentication error */}
                {error && (
                    <p className="text-danger text-sm" role="alert">
                        {error}
                    </p>
                )}

                {/* Login button */}
                <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary text-background font-heading uppercase rounded-button px-4 py-3 hover:shadow-glow-pink disabled:opacity-50"
                >
                    {loading ? "Signing in..." : "Enter the Store"}
                </button>
            </form>

            {/* Retro decoration */}
            <div className="vhs-stripe mt-8" />

            <p className="font-retro text-warning text-xs text-center tracking-widest mt-4">
                BE KIND, REWIND
            </p>
        </div>
    );
};

export default LoginForm;