import { FiUser } from "react-icons/fi";

const Navbar = () => {
  return (
    <nav className="w-full border-b border-white/10 bg-black">
      <div className="mx-auto flex h-[64px] max-w-7xl items-center justify-between px-10">
        {/* Left */}
        <div className="flex items-center gap-3">
          <img
            src="/bird.png"
            alt="Aether Logo"
            className="h-15 w-15 object-contain"
          />

          <h1 className="text-3xl font-semibold tracking-tight text-white">
            AETHER
          </h1>
        </div>

        {/* Right */}
        <div className="flex items-center gap-8">

          <button className="text-[14px] text-white/70 transition hover:text-white">
            Contact
          </button>

          <button className="text-[14px] text-white/70 transition hover:text-white">
            Log in
          </button>

          <button className="rounded-full bg-white px-3 py-1 text-[14px] font-medium text-black transition hover:bg-neutral-200">
            Sign up
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;