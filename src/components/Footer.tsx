/**
 * File: Footer.tsx
 * Author: Alyssa DaCosta
 * Date: December 3, 2026
 * This component displays company information for the IMR portal.
 * It does not receive any props.
 * It organizes company branding and contact information using the global theme.
 * The output is a responsive footer shared throughout the application
 */

// Footer component
const Footer = () => {
    return (
        <footer className="bg-surface">

            {/* Retro decorative stripe */}
            <div className="vhs-stripe" />

            <div className="max-w-6xl mx-auto px-6 py-8">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

                    {/* Company information */}
                    <div>
                        <h2 className="font-heading text-lg text-primary">
                            Internet Movies Rental 
                        </h2>

                        <p className="text-sm text-muted mt-2">
                            Your neighbourhood video store, digitized.
                        </p>

                        <p className="font-retro text-warning text-sm tracking-widest mt-4">
                            BE KIND, REWIND
                        </p>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h2 className="font-retro text-secondary text-sm tracking-widest uppercase mb-3">
                            Contact Us 
                        </h2>

                        <div className="text-sm text-muted space-y-1">
                            <p>1987 Cinema Avenue</p>
                            <p>Calgary, Alberta</p>
                            <p>Phone: 403-555-0198</p>
                            <p>Email: rentals@example.com</p>
                        </div>
                    </div>
                </div>

                {/* Copyright information */}
                <div className="border-t border-border mt-8 pt-4">
                    <p className="text-sm text-muted text-center">
                        © 2026 Internet Movies Rental Company
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;