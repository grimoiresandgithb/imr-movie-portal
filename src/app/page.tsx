/**
 * File: page.tsx
 * Author: Alyssa DaCosta
 * Date: December 3, 2026
 * This file defines the main page of the IMR movie protal.
 * The component does not receive any props
 * It imports and renders the MoviePortal component.
 * The output is the main application page with authentication and movie management
 */

// Imports
import MoviePortal from "@/components/MoviePortal";

// Page component
const Home = () => {
  return <MoviePortal />

};

export default Home;