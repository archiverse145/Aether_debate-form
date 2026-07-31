import React from "react";
import Navbar from "./Navbar";
import Page1content from "./Page1content";

const Section1 = () => {
  return (
    <section
      className="relative min-h-screen overflow-hidden"
      style={{
  background: `
    radial-gradient(
      ellipse at top,
      #1f1f1f 0%,
      #121212 20%,
      #050505 45%,
      #000000 80%,
      #000000 100%
    )
  `,
}}
    >
      {/* Navbar */}
      <Navbar />

      {/* Hero will come here */}
      <Page1content />
    </section>
  );
};

export default Section1;