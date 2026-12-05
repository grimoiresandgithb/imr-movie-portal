/**
 * File: Navbar.tsx 
 * Author: Alyssa DaCosta
 * Date: December 3, 2026
 * This component displays the shared navigation bar for the IMR portal.
 * It does not receive any props.
 * It displays company branding and navigation using the global theme.
 * The output is a responsive navbar inspired by retro video rental signage.
 * 
 */

// Imports
import Link from "next/link";

// Navbar component
const Navbar = () => {
    return (
        <header className="bg-surface">

            <nav className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                {/* Company branding */}
                <div>
                    <p className="font-heading text-4xl italic neon-text-pink">
                        IMR 
                    </p>

                    <p className="font-retro text-xs tracking-widest text-secondary uppercase mt-1">
                        Internet Movies Rental
                    </p>
                </div>

                {/* Navigation links */}
                <div className="flex flex-wrap items-center gap-6">
                    <Link 
                        href="/"
                        className="font-retro text-sm uppercase text-secondary hover:text-primary"
                    >
                        Movie Library 
                    </Link>
                </div>
            </nav>

            {/* Retro decorative stripe */}
            <div className="vhs-strips" />
        </header>
    );
};

export default Navbar;