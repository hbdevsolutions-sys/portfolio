export default function Projects() {
  return (
    <section className="p-10 bg-gray-100">
      <h2 className="text-2xl font-bold">Mes projets</h2>

      <div className="mt-6">
        <div className="p-4 bg-white shadow rounded">
          <h3 className="font-bold">Application Gestion Magasin</h3>
          <p>C# + SQL Server</p>
        </div>
      </div>
      <section id="projects" className="max-w-6xl mx-auto py-20 px-4">
      <h2 className="text-3xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-zinc-900 p-5 rounded-xl border border-white/10 hover:scale-105 transition">
          <h3 className="font-bold text-blue-400">Store Management App</h3>
          <p className="text-gray-400 text-sm mt-2">C# + SQL Server</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl border border-white/10 hover:scale-105 transition">
          <h3 className="font-bold text-blue-400">E-commerce Website</h3>
          <p className="text-gray-400 text-sm mt-2">Laravel + React</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl border border-white/10 hover:scale-105 transition">
          <h3 className="font-bold text-blue-400">Portfolio Website</h3>
          <p className="text-gray-400 text-sm mt-2">React + Tailwind</p>
        </div>

      </div>
    </section>
    </section>
  );
}