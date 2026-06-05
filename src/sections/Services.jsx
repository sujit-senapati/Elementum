import React from "react";
import { ArrowRight } from "lucide-react";

const services = [
  {
    description: "Office of multiple interest content",
    title: "Collaborative & partnership",
  },
  {
    description: "The hanger US Air force digital experimental",
    title: "We talk about our weight",
  },
  {
    description: "Delta faucet content, social, digital",
    title: "Piloting digital confidence",
  },
];

const Services = () => {
  return (
    <section className="relative py-20 px-6 md:px-10 lg:px-20 overflow-hidden">


{/* Heading */}
<div className="relative mb-20">

<h2
  className="
    font-gerbil
    text-5xl
    md:text-7xl
    lg:text-8xl
    leading-none
    max-w-5xl
  "
>
    <span>
      What we{" "}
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
        can
      </span>
    </span>

    <br />

    <span>offer you!</span>
  </h2>

  {/* Yellow Underline */}
  <div
    className="
      absolute
      left-0
      bottom-0
      w-40
      md:w-56
      h-[3px]
      bg-[#EFB545]
      rotate-[-2deg]
    "
  />

  <div
    className="
      absolute
      left-8
      bottom-[-8px]
      w-36
      md:w-52
      h-[3px]
      bg-[#EFB545]
      rotate-[-2deg]
    "
  />

  {/* Long Red Squiggle */}
  <svg
    className="
      hidden lg:block
      absolute
      top-0
      right-[-80px]
      w-[55vw]
      h-[180px]
      pointer-events-none
    "
    viewBox="0 0 700 180"
  >

    {/* Main Line */}
    <path
      d="
        M0 150
        C80 180, 40 20, 180 40
        C350 70, 450 120, 700 20
      "
      fill="none"
      stroke="#ff6b6b"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>

</div>

      {/* Services */}
      <div className="border-t border-black/10">
        {services.map((service, index) => (
          <div
            key={index}
            className="
              border-b
              border-black/10
              py-8
              md:py-10
            "
          >
            <div
              className="
                flex
                flex-col
                md:flex-row
                md:items-center
                md:justify-between
                gap-4
              "
            >
              {/* Left */}
              <p
                className="
                  text-sm
                  md:text-base
                  max-w-[220px]
                  text-black/80
                "
              >
                {service.description}
              </p>

              {/* Center */}
              <h3
                className="
                  font-gerbil
                  text-3xl
                  md:text-5xl
                  lg:text-6xl
                  text-left
                  md:text-center
                  flex-1
                "
              >
                {service.title}
              </h3>

              {/* Right */}
              <div
                className="
                  flex
                  justify-end
                  md:w-[80px]
                "
              >
                <ArrowRight
                  size={28}
                  strokeWidth={1.5}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;