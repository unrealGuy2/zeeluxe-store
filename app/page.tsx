import React from 'react';

// 1. Import our Navbar
import Navbar from './Navbar';
// 2. Import our Hero
import Hero from './Hero';
// 3. Import our Featured component
import Featured from './Featured';
// 4. Import our new Footer component
import Footer from './Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Featured />
      <Footer /> {/* <-- Add it here */}
    </main>
  );
}