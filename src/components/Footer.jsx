import React from "react";

const Footer = () => {
  return (
    <footer
      className="
        relative
        overflow-hidden
        flex
        flex-col
        items-center
        bg-[#D7EEDD]
        px-6
        md:px-10
        py-16
      "
    >
{/* Decorative Arrows */}
<svg
  className="
    md:block
    absolute
    top-2
    left-1/2
    -translate-x-1/2
    w-32
    h-16
    pointer-events-none
  "
  viewBox="0 0 120 60"
>
  {/* Arrow 1 */}
  <path
    d="M15 5 C15 25, 40 20, 40 40"
    stroke="#ff6666"
    strokeWidth="3"
    fill="none"
    strokeLinecap="round"
  />
  <path
    d="M35 34 L40 40 L46 34"
    stroke="#ff6666"
    strokeWidth="3"
    fill="none"
    strokeLinecap="round"
  />

  {/* Arrow 2 */}
  <path
    d="M70 5 C70 25, 95 20, 95 40"
    stroke="#ff6666"
    strokeWidth="3"
    fill="none"
    strokeLinecap="round"
  />
  <path
    d="M90 34 L95 40 L101 34"
    stroke="#ff6666"
    strokeWidth="3"
    fill="none"
    strokeLinecap="round"
  />
</svg>

      {/* Purple Shape */}
<div
  className="
    hidden md:block
    absolute
    right-10
    top-52
    w-20
    h-32
    md:w-24
    md:h-40
    bg-[#934CEC]
    rounded-r-full
    -rotate-[135deg]
  "
/>

      <div
        className="
          flex
          flex-col
          items-center
          gap-4
          border-b
          border-black/20
          pb-12
          w-full
          max-w-5xl
        "
      >
        <div
          className="
            font-gerbil
            text-4xl
            md:text-6xl
            text-center
            leading-none
          "
        >
          <div>Subscribe to</div>
          <div>our newsletter</div>
        </div>

        <span
          className="
            text-xs
            md:text-sm
            text-center
          "
        >
          To make your stay special and even more memorable
        </span>

        <button
          className="
            bg-black
            text-white
            rounded-full
            px-6
            py-3
            text-sm
            hover:opacity-90
            transition
          "
        >
          Subscribe Now
        </button>
      </div>

      <div
        className="
          w-full
          max-w-6xl
          mt-12
          grid
          grid-cols-2
          md:grid-cols-4
          gap-y-12
          gap-x-8
          justify-items-center
        "
      >
        <div className="flex flex-col gap-4 text-xs">
          <h2 className="font-gerbil text-lg">Company</h2>

          <a href="">Home</a>
          <a href="">Studio</a>
          <a href="">Service</a>
          <a href="">Blog</a>
        </div>

        <div className="flex flex-col gap-4 text-xs">
          <h2 className="font-gerbil text-lg">
            Terms & Policies
          </h2>

          <a href="">Privacy Policy</a>
          <a href="">Terms & Conditions</a>
          <a href="">Explore</a>
          <a href="">Accessibility</a>
        </div>

        <div className="flex flex-col gap-4 text-xs">
          <h2 className="font-gerbil text-lg">
            Follow Us
          </h2>

          <a href="">Instagram</a>
          <a href="">LinkedIn</a>
          <a href="">Youtube</a>
          <a href="">Twitter</a>
        </div>

        <div className="flex flex-col gap-4 text-xs">
          <h2 className="font-gerbil text-lg">
            Contact Us
          </h2>

          <div>
            <p>1498W Flutton St, STE</p>
            <p>2D Chicago, IL 63867</p>
          </div>

          <p>(123) 456 789000</p>

          <p>info@elementum.com</p>
        </div>
      </div>

      <div className="mt-16 text-center">
        <span className="text-xs md:text-sm">
          ©2023 Elementum. All rights reserved
        </span>
      </div>
    </footer>
  );
};

export default Footer;