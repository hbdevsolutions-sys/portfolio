export default function Hero() {
  return (
   <section id="home" className="h-screen flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-5xl font-bold">
        Hi, I'm <span className="text-blue-400">HB Dev</span>
      </h1>

      <p className="text-gray-400 mt-4 text-lg max-w-xl">
        Full Stack Developer spécialisé en React, Laravel et C#
      </p>

      <div className="mt-6 flex gap-4">
        <button className="bg-blue-500 px-6 py-2 rounded-full hover:bg-blue-600 transition">
          View Projects
        </button>

        <button className="border border-white/20 px-6 py-2 rounded-full hover:bg-white/10">
          Contact Me
        </button>
      </div>
    </section>
  );
}