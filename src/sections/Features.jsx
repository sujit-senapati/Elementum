import React from "react";

import team1 from "../assets/pictures/office1.jpg";
import team2 from "../assets/pictures/office2.jpg";

const Features = () => {
  return (
    <section className="relative overflow-hidden py-24 px-6 md:px-10 lg:px-20">
      <div
        className="
    absolute
    top-0
    left-1/2
    -translate-x-1/2
    w-[300px]
    h-[300px]
    bg-[#FF7171]
    opacity-15
    blur-[120px]
    rounded-full
    pointer-events-none
  "
      />

      {/* Top Row */}
      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>
          <h2 className="font-gerbil text-5xl md:text-7xl leading-none">
            Tomorrow should
            <br />
            be better than{" "}
            <span className="relative inline-block">
              <span
                className="
                  absolute
                  inset-0
                  bg-[#D7EEDD]
                  rounded-full
                  scale-110
                  -z-10
                "
              />
              today
            </span>
          </h2>

          {/* Yellow Lines */}
          <div className="mt-2 w-40 h-[3px] bg-[#EFB545] rotate-[-2deg]" />
          <div className="mt-1 ml-4 w-36 h-[3px] bg-[#EFB545] rotate-[-2deg]" />

          <p className="mt-8 text-sm md:text-base max-w-md">
            We are a team of strategists, designers communicators,
            researchers. Together, we belive that progress only
            happens when you refuse to play things safe.
          </p>

          <button className="mt-8 flex items-center gap-3 text-sm">
            Read more
            <span>→</span>
          </button>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center">

          {/* Pink Shape */}
          <div
            className="
              absolute
              top-8
              right-4
              w-24
              h-24
              bg-[#FF7171]
              rotate-12
            "
          />

          <img
            src={team1}
            alt=""
            className="
              relative
              z-10
              w-[280px]
              h-[280px]
              md:w-[420px]
              md:h-[420px]
              rounded-full
              object-cover
            "
          />
        </div>
      </div>

      {/* Squiggle Line */}
      <svg
        className="
          hidden lg:block
          absolute
          left-0
          top-[42%]
          w-full
          h-[350px]
          pointer-events-none
        "
        viewBox="0 0 1400 350"
      >
        <path
          d="
            M0 250
            C250 150, 350 350, 700 250
            C900 200, 950 50, 1100 50
            C1300 50, 1400 120, 1400 120
          "
          fill="none"
          stroke="#ff6b6b"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      {/* Bottom Row */}
      <div className="grid lg:grid-cols-2 gap-16 items-center mt-24">

        {/* Image */}
        <div className="relative flex justify-center lg:order-1">

          {/* Pink Triangle */}
          <div
            className="
              absolute
              left-4
              top-12
              w-0
              h-0
              border-l-[60px]
              border-r-[60px]
              border-b-[100px]
              border-l-transparent
              border-r-transparent
              border-b-[#FF7171]
            "
          />

          <div
            className="
              absolute
              right-8
              bottom-0
              w-0
              h-0
              border-l-[50px]
              border-r-[50px]
              border-b-[90px]
              border-l-transparent
              border-r-transparent
              border-b-[#FF7171]
            "
          />

          <img
            src={team2}
            alt=""
            className="
              relative
              z-10
              w-[280px]
              h-[280px]
              md:w-[420px]
              md:h-[420px]
              rounded-full
              object-cover
            "
          />
        </div>

        {/* Text */}
        <div className="lg:order-2">
          <h2 className="font-gerbil text-5xl md:text-7xl leading-none">

            <span className="relative inline-block">
              <span
                className="
                  absolute
                  inset-0
                  bg-[#D7EEDD]
                  rounded-full
                  scale-110
                  -z-10
                "
              />
              See
            </span>{" "}
            how we can
            <br />
            help you progress
          </h2>

          <div className="mt-2 ml-32 w-44 h-[3px] bg-[#EFB545] rotate-[-2deg]" />
          <div className="mt-1 ml-40 w-40 h-[3px] bg-[#EFB545] rotate-[-2deg]" />

          <p className="mt-8 text-sm md:text-base max-w-md">
            We add a layer of fearless insights and action that
            allows change makers to accelerate their progress in
            areas such as brand, design, communications and social
            research.
          </p>

          <button className="mt-8 flex items-center gap-3 text-sm">
            Read more
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;