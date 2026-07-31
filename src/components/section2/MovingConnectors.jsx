import React from "react";

const socials = [
  { name: "Instagram", icon: "/ig.jpg" },
  { name: "LinkedIn", icon: "/linkdin.jpg" },
  { name: "Reddit", icon: "/reddit.jpg" },
  { name: "Telegram", icon: "/x.jpg" },
  { name: "GitHub", icon: "/github.jpg" },
  { name: "Telegram", icon: "/tg.jpg" },
  { name: "Mail", icon: "/mail.jpg" },
];

const MovingConnectors = () => {
  return (
    <div className="relative overflow-hidden py-4 border-y border-white/10 bg-black">

      {/* Left Fade */}
      <div className="absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-black to-transparent" />

      {/* Right Fade */}
      <div className="absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-black to-transparent" />

      <div className="flex w-max animate-marquee">

        {[...socials, ...socials].map((item, index) => (
          <div
            key={index}
            className="mx-14 flex items-center gap-3 opacity-70 transition duration-300 hover:opacity-100"
          >
            <img
              src={item.icon}
              alt={item.name}
              className="h-9 w-9 object-contain"
            />

            <span className="text-xl font-medium text-white">
              {item.name}
            </span>
          </div>
        ))}

      </div>
    </div>
  );
};

export default MovingConnectors;