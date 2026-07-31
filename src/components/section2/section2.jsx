import React from "react";
import MovingConnectors from "./MovingConnectors";
import Content from "./content";
import Add from "./add";
import Slides from "./Slides";

const Section2 = () => {
  return (
    <section
      className="min-h-screen"
      style={{
        background: `
          radial-gradient(
            ellipse at center,
            #202020 0%,
            #181818 25%,
            #0d0d0d 55%,
            #000000 100%
          )
        `,
      }}
    >
      <MovingConnectors />

      <div className="mx-auto w-[90%] flex items-center justify-between min-h-screen pt-8">
  <div className="flex items-center justify-between">
    <Content />
    <Slides />
  </div>

  <div className="mt-24">
    <Add />
  </div>
</div>
    </section>
  );
};

export default Section2;