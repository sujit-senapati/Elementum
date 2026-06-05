import React from "react";

import person1 from "../assets/pictures/person1.jfif";
import person2 from "../assets/pictures/person2.jfif";
import person3 from "../assets/pictures/person3.jfif";
import person4 from "../assets/pictures/person4.jfif";
import person5 from "../assets/pictures/person5.jfif";
import person6 from "../assets/pictures/person6.jfif";
import person7 from "../assets/pictures/person7.jfif";

const Hero = () => {
  return (
    <section className="relative overflow-hidden px-6 md:px-10 lg:px-20 pt-10 pb-40">

      {/* Left Squiggle */}
<svg
  className="hidden lg:block absolute left-0 top-36 w-[70px] h-[340px]"
  viewBox="0 0 70 340"
>
  {/* Red Line */}
  <path
    d="
      M15 0
      C55 50, -10 120, 35 170
      C70 220, 5 290, 45 340
    "
    fill="none"
    stroke="#ff6b6b"
    strokeWidth="4"
    strokeLinecap="round"
  />

  {/* Black Line */}
  <path
    d="
      M40 0
      C80 50, 15 120, 60 170
      C95 220, 30 290, 70 340
    "
    fill="none"
    stroke="black"
    strokeWidth="4"
    strokeLinecap="round"
  />
</svg>

      {/* Purple Half Circle */}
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
    rotate-[30deg]
  "
/>

      {/* Heading */}
      <div className="flex flex-col items-center text-center">

        <h1
          className="
            font-gerbil
            text-4xl
            md:text-6xl
            lg:text-7xl
            leading-[0.88]
          "
        >
          The thinkers and
          <br />

          doers were{" "}
          <span className="relative inline-block">
            <span
              className="
                absolute
                inset-0
                bg-[#FFC2EA]
                rounded-full
                scale-110
                -z-10
              "
            />
            changing
          </span>

          <br />

          the{" "}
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
            status
          </span>{" "}
          Quo with
        </h1>

        {/* Yellow Scribbles */}
        <div className="relative w-[250px] md:w-[450px] mt-4">
          <div className="absolute w-full h-[3px] bg-[#EFB545] rotate-[-3deg]" />
          <div className="absolute top-4 left-10 w-[80%] h-[3px] bg-[#EFB545] rotate-[-3deg]" />
        </div>

        {/* Description */}
        <p
          className="
            mt-12
            max-w-2xl
            text-sm
            md:text-lg
          "
        >
          We are a team of strategists, designers communicators,
          researchers. Together, we believe that progress only
          happens when you refuse to play things safe.
        </p>
      </div>

      {/* DESKTOP SCATTERED AVATARS */}
      <div className="relative hidden lg:block h-[320px] mt-16">

        <img
          src={person1}
          alt=""
          className="
            absolute
            left-[3%]
            top-[140px]
            w-28
            h-28
            rounded-full
            object-cover
          "
        />

        <img
          src={person2}
          alt=""
          className="
            absolute
            left-[16%]
            top-[80px]
            w-24
            h-24
            rounded-full
            object-cover
          "
        />

        <img
          src={person3}
          alt=""
          className="
            absolute
            left-[28%]
            top-[150px]
            w-32
            h-32
            rounded-full
            object-cover
          "
        />

        <img
          src={person4}
          alt=""
          className="
            absolute
            left-[45%]
            top-[60px]
            w-36
            h-36
            rounded-full
            object-cover
          "
        />

        <img
          src={person5}
          alt=""
          className="
            absolute
            left-[58%]
            top-[120px]
            w-28
            h-28
            rounded-full
            object-cover
          "
        />

        <img
          src={person6}
          alt=""
          className="
            absolute
            left-[76%]
            top-[70px]
            w-36
            h-36
            rounded-full
            object-cover
          "
        />

        <img
          src={person7}
          alt=""
          className="
            absolute
            left-[90%]
            top-[130px]
            -translate-x-full
            w-28
            h-28
            rounded-full
            object-cover
          "
        />
      </div>

      {/* MOBILE/TABLET VERSION */}
      <div
        className="
          lg:hidden
          mt-16
          grid
          grid-cols-2
          md:grid-cols-4
          gap-6
          justify-items-center
        "
      >
        {[person1, person2, person3, person4, person5, person6, person7].map(
          (person, index) => (
            <img
              key={index}
              src={person}
              alt=""
              className="
                w-24
                h-24
                md:w-32
                md:h-32
                rounded-full
                object-cover
              "
            />
          )
        )}
      </div>

    </section>
  );
};

export default Hero;