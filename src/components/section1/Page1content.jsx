import React from "react";

const Page1content = () => {
  return (
    <div className="flex h-[calc(100vh-64px)] flex-col items-center justify-center text-center">


      {/* Heading */}
      <h1 className="text-7xl font-light leading-tight text-white">
        AI: Boon
        <br />
        or Bane?
      </h1>

      {/* Subtitle */}
      <p className="mt-8 text-2xl font-extralight leading-relaxed text-white/75">
        Every opinion deserves
        <br />
        to be challenged.
      </p>

      {/* Button */}
      <button className="mt-10 rounded-full bg-white px-8 py-3 text-base font-medium text-black transition duration-300 hover:scale-105 hover:bg-neutral-200">
        Join the Debate
      </button>

    </div>
  );
};

export default Page1content;