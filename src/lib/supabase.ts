/**
 * File: supabase.ts
 * Author: Alyssa DaCosta
 * Date: December 3, 2026
 * This file configures the Supabase client for the IMR portal
 * It receives the project URL and publishable key from environment variables.
 * It uses these values to establish access to Supabase services.
 * The client supports database queries and user authentication.
 * The output is a reusable Supabase client exported to the application.
 */

// Imports
import { createClient } from "@supabase/supabase-js";
import { create } from "domain";

// Environment variables 
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

// Initialize and export the Supabase client
export const supabase = createClient(supabaseUrl, supabaseKey);