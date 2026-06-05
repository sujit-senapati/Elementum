import React from "react";

const MenuOverlay = ({ menuOpen, setMenuOpen }) => {
  const links = ["Home", "Studio", "Services", "Contact", "FAQs"];

  return (
    <div
      className={`fixed inset-0 bg-white z-50 flex items-center justify-center transition-all duration-500 ${
        menuOpen
          ? "translate-x-0 opacity-100"
          : "translate-x-full opacity-0 pointer-events-none"
      }`}
    >
      <ul className="flex flex-col items-center gap-8">
        {links.map((link) => (
          <li
            key={link}
            onClick={() => setMenuOpen(false)}
            className="text-5xl md:text-7xl cursor-pointer hover:opacity-60 transition-all duration-300"
          >
            {link}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MenuOverlay;