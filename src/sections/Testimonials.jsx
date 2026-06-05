import React from "react";

import person1 from "../assets/pictures/person1.jfif";
import person2 from "../assets/pictures/person2.jfif";
import person3 from "../assets/pictures/person3.jfif";
import person4 from "../assets/pictures/person4.jfif";
import person5 from "../assets/pictures/person5.jfif";
import person6 from "../assets/pictures/person6.jfif";
import person7 from "../assets/pictures/person7.jfif";

const Testimonials = () => {
  return (
    <section className="relative overflow-hidden py-20 px-6">
      {/* Heading */}
      <div className="flex flex-col items-center mb-12">
        <h2 className="font-gerbil text-center text-4xl md:text-6xl lg:text-7xl leading-none">
          <span className="relative inline-block">
            <span className="absolute inset-0 bg-[#D7EEDD] rounded-full scale-110 -z-10" />
            What
          </span>{" "}
          our customer
          <br />
          says{" "}
          <span className="relative inline-block">
            About Us
            <span className="absolute left-0 bottom-0 w-full h-[3px] bg-[#EFB545] rotate-[-2deg]" />
            <span className="absolute left-4 bottom-[-8px] w-[90%] h-[3px] bg-[#EFB545] rotate-[-2deg]" />
          </span>
        </h2>
      </div>

      {/* Main Content */}
      <div className="relative max-w-6xl mx-auto flex justify-center items-center min-h-[450px]">
        {/* Testimonial Card */}
        <div className="bg-[#DDE5DF] rounded-[2rem] p-8 md:p-12 max-w-xl text-center relative z-10">
          <div className="text-7xl text-gray-400 absolute left-6 top-2">
            “
          </div>

          <p className="text-sm md:text-lg leading-relaxed">
            Elementum delivered the site within the timeline as they
            requested. In the end, the client found a 50% increase in
            traffic within days since its launch. They also had an
            impressive ability to use technologies that the company
            hasn't used, which have also proved to be easy to use and
            reliable.
          </p>

          <div className="text-7xl text-gray-400 absolute right-6 bottom-[-20px]">
            ”
          </div>
        </div>

        {/* Left Side Avatars */}
        <img
          src={person1}
          alt=""
          className="hidden lg:block absolute left-0 top-0 w-20 h-20 rounded-full object-cover"
        />

        <img
          src={person2}
          alt=""
          className="hidden lg:block absolute left-10 top-36 w-28 h-28 rounded-full object-cover"
        />

        <img
          src={person3}
          alt=""
          className="hidden lg:block absolute left-0 bottom-10 w-16 h-16 rounded-full object-cover"
        />

        <img
          src={person4}
          alt=""
          className="hidden lg:block absolute left-[-20px] top-28 w-10 h-10 rounded-full object-cover"
        />

        {/* Right Side Avatars */}
        <img
          src={person5}
          alt=""
          className="hidden lg:block absolute right-0 top-0 w-24 h-24 rounded-full object-cover"
        />

        <img
          src={person6}
          alt=""
          className="hidden lg:block absolute right-20 top-12 w-14 h-14 rounded-full object-cover"
        />

        <img
          src={person7}
          alt=""
          className="hidden lg:block absolute right-0 bottom-0 w-36 h-36 rounded-full object-cover"
        />

        <img
          src={person6}
          alt=""
          className="hidden lg:block absolute right-24 top-40 w-16 h-16 rounded-full object-cover"
        />
      </div>

      {/* Mobile Avatar Row */}
      <div className="lg:hidden flex justify-center -space-x-4 mt-10">
        {[person1, person2, person3, person4, person5].map(
          (person, index) => (
            <img
              key={index}
              src={person}
              alt=""
              className="w-12 h-12 rounded-full border-2 border-white object-cover"
            />
          )
        )}
      </div>
    </section>
  );
};

export default Testimonials;