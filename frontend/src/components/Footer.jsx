export default function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-800 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          <div>
            <h2 className="text-red-600 text-2xl font-black">
              BOOKFLIX
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Descubra, explore e favorite seus livros favoritos.
            </p>
          </div>

          <div className="flex gap-6 text-gray-400 text-sm">
            <a
              href="https://openlibrary.org"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Open Library
            </a>

            <a
              href="https://github.com/Laura-zs/BookFlix-FullStack"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              GitHub
            </a>

            <a
              href="https://github.com/Laura-zs/BookFlix-FullStack/blob/main/README.md"
              className="hover:text-white transition"
            >
              Sobre
            </a>
          </div>

        </div>

        <div className="border-t border-zinc-800 mt-8 pt-6 text-center text-gray-500 text-sm">

          © {new Date().getFullYear()} BookFlix • Projeto Full Stack em React, Node.js e MongoDB.

        </div>

      </div>
    </footer>
  );
}