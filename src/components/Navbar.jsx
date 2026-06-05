import React, { useState } from "react";
import MenuOverlay from "./MenuOverlay";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="flex items-center justify-between px-6 md:px-12 lg:px-20 py-6 w-full mx-1">
        {/* Logo */}
        <div className="font-gerbil text-2xl cursor-pointer relative z-[60] -mr-10">
          Elementum
        </div>

        {/* Desktop Navigation */}
        {!menuOpen && (
          <ul className="hidden md:flex gap-8 text-sm font-satoshi relative z-[60] -ml-10">
            <li className="cursor-pointer hover:opacity-70 transition">
              Home
            </li>
            <li className="cursor-pointer hover:opacity-70 transition">
              Studio
            </li>
            <li className="cursor-pointer hover:opacity-70 transition">
              Services
            </li>
            <li className="cursor-pointer hover:opacity-70 transition">
              Contact
            </li>
            <li className="cursor-pointer hover:opacity-70 transition">
              FAQs
            </li>
          </ul>
        )}

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative z-[60] flex flex-col gap-2 cursor-pointer"
        >
          <span
            className={`block h-[2px] w-8 bg-black transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[5px]" : ""
              }`}
          />

          <span
            className={`block h-[2px] w-8 bg-black transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[5px]" : ""
              }`}
          />
        </button>
      </nav>

      <MenuOverlay
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />
    </>
  );
};

export default Navbar;