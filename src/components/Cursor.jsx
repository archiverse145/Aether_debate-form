import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Cursor = () => {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const moveCursor = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <motion.div
      className="
        fixed
        top-0
        left-0
        z-[9999]
        h-6
        w-6
        rounded-full
        border
        border-white/20
        bg-white/5
        backdrop-blur-xl
        shadow-[0_0_25px_rgba(255,255,255,0.08)]
        pointer-events-none
      "
      animate={{
        x: mousePosition.x - 12,
        y: mousePosition.y - 12,
      }}
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 20,
        mass: 0.8,
      }}
    />
  );
};

export default Cursor;