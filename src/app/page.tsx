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
      <p className="text-sm font-medium tracking-widest text-amber-400">
        THE COLLECTION 
      </p>

      <h1 className="text-3xl font-bold mt-2">
        Movie Library 
      </h1>

      <p className="text-slate-400 mt-2">
        Manage the IMR movie collection.
      </p>
    </main>
  );
};

export default Home;