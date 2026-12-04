/**
 * File: page.tsx
 * Author: Alyssa DaCosta
 * Date: December 3, 2026
 * This file defines the main page of the IMR movie protal.
 * The component does not receive any props
 * It displays the introductory content for the movie management applicaiton.
 * The output is the main movie library page.
 */

// Page component
const Home = () => {
  return (
    <main className="max-w-6xl mx-auto px-6 py-8">

      {/* Collection label */}
      <p className="font-retro text-secondary text-sm tracking-widest uppercase">
        The Collection 
      </p>

      {/* Page heading */}
      <h1 className="text-4xl md:text-5xl font-heading uppercase neon-text-pink mt-3">
        Movie Library 
      </h1>

      {/* Page description */}
      <p className="text-slate-400 mt-2">
        Manage the IMR movie collection.
      </p>

      {/* Retro decorative stripe */}
      <div className="vhs-stripe w-48 mt-6" />
    </main>
  );
};

export default Home;