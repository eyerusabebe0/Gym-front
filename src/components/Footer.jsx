// components/Footer.js
import React from 'react';

function Footer() {
  return (
    <footer className="bg-black py-6 px-4 text-center border-t border-yellow-400">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-extrabold text-yellow-400 flex items-center justify-center gap-2 mb-2">
          JEFIT
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          © 2026 JEFIT Gym. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;