/**
 * File: movie.ts
 * Author: Alyssa DaCosta
 * Date: December 3, 2026
 * This file defines the structure of a movie record.
 * It does not receive any external inputs.
 * It describes the fields stored in the Supabase movies table.
 * The output is a reusable TypeScript interface for movie components.
 */

// Movie interface
export interface Movie {
    id: number;
    title: string;
    actors: string[];
    release_year: number;
}

// Movie input interface 
export interface MovieInput {
    title: string;
    actors: string[];
    release_year: number;
}