import Slide1 from "./Slide1";
import Slide2 from "./Slide2";

const Slides = () => {
  return (
    <div className="ml-20 flex flex-col gap-8">

      <div className="w-[800px] rounded-xl border border-white/10 bg-[#202020]/80 backdrop-blur-3xl shadow-2xl overflow-hidden">
        <Slide1 />
      </div>

      <div className="w-[800px] rounded-xl border border-white/10 bg-[#202020]/80 backdrop-blur-3xl shadow-2xl overflow-hidden">
        <Slide2 />
      </div>

    </div>
  );
};

export default Slides;