import Heading from "./Heading";
import TrendingCard from "./TrendingCard";

const Section3 = () => {
  return (
    <section
      className="min-h-screen flex flex-col items-center justify-center px-8"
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
      <Heading />

      <div className="mt-16">
        <TrendingCard />
      </div>
    </section>
  );
};

export default Section3;