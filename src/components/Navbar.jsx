import { useEffect, useState } from "react";
export default function Navbar() {
    const [dark, setDark] = useState(false);
     useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);
  return (
    <nav 
         className="fixed w-full top-0 bg-white dark:bg-zinc-950 border-b dark:border-white/10">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="font-bold text-blue-500">HB Dev Solutions</h1>

        <div className="flex items-center gap-6 text-sm">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#contact" className="hover:text-white">Contact</a>

           {/* TOGGLE 
          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 rounded-full border dark:border-white/20"
          >
            {dark ? "🌙 Dark" : "☀️ Light"}
          </button>*/}
        </div>
         {/* mobile menu icon */}
        <button className="md:hidden text-2xl">
          ☰
        </button>

      </div>
    </nav>
  );
}