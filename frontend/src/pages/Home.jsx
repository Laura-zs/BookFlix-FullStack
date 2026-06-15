import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { searchBooks } from "../services/googleBooks";

import BookRow from "../components/BookRow";

import SearchBar from "../components/SearchBar";

import { getQuote } from "../services/quote";

import Footer from "../components/Footer";

export default function Home() {

  const [books, setBooks] = useState([]);

  const [recommended, setRecommended] =
    useState([]);

  const [featuredBook, setFeaturedBook] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [quote, setQuote] = useState(null);

  const [showQuote, setShowQuote] =
    useState(false);

  // categorias
  const categories = [

    {
      title: "Tendências da Semana",
      query: "bestseller"
    },

    {
      title: "Fantasia Épica",
      query: "fantasy"
    },

    {
      title: "Mistério & Suspense",
      query: "thriller"
    },

    {
      title: "Romances Memoráveis",
      query: "romance"
    }

  ];

  // pesquisar livros
  async function handleSearch(query) {

    setSearch(query);

    // pesquisa vazia
    if (query.trim() === "") {

      setBooks([]);

      return;

    }

    setLoading(true);

    try {

      const data =
        await searchBooks(query);

      setBooks(
        data.filter(book => book.key)
      );

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  }

  // carregar recomendados
  useEffect(() => {

    async function fetchRecommended() {

      try {

        const promises =
          categories.map(async (category) => {

            const response =
              await fetch(

                `https://openlibrary.org/search.json?q=${category.query}`

              );

            const data =
              await response.json();

            return {

              title: category.title,

              books:
                data.docs
                  .filter(book => book.key)
                  .slice(0, 12)

            };

          });

        const results =
          await Promise.all(promises);

        setRecommended(results);

        // livro destaque
        if (
          results[0] &&
          results[0].books.length > 0
        ) {

          setFeaturedBook(
            results[0].books[0]
          );

        }

      } catch (error) {

        console.log(error);

      }

    }

    fetchRecommended();

  }, []);

  useEffect(() => {

    async function fetchQuote() {

      const quote =
        await getQuote();

      console.log("Quote recebida:", quote);

      if (quote) {

        setQuote(quote);

        setShowQuote(true);

        setTimeout(() => {

          setShowQuote(false);

        }, 8000);

      }

    }

    fetchQuote();

  }, []);

  return (

    <div className="bg-black text-white min-h-screen overflow-x-hidden">

      {/* NOTIFICAÇÃO LITERÁRIA */}
      {
        showQuote &&
        quote && (

          <div
            className="
            fixed
            bottom-6
            right-6
            z-50
            max-w-md
            animate-[slideIn_0.5s_ease]
          "
          >

            <div
              className="
              bg-zinc-900/95
              backdrop-blur-md
              border
              border-red-600/30
              rounded-2xl
              shadow-2xl
              p-5
            "
            >

              <div className="flex justify-between items-start mb-3">

                <h3 className="text-red-500 font-bold text-lg">

                  📖 Citação do Dia

                </h3>

                <button

                  onClick={() =>
                    setShowQuote(false)
                  }

                  className="
                  text-gray-400
                  hover:text-white
                  transition
          "

                >

                  ✕

                </button>

              </div>

              <p
                className="
                text-gray-200
                italic
                leading-7
                mb-3
              "
              >

                "{quote.content}"

              </p>

              <p
                className="
                text-gray-400
                text-sm
                font-semibold
              "
              >

                — {quote.author}

              </p>

            </div>

          </div>

        )
      }

      {/* HERO */}
      {
        featuredBook && (

          <div className="relative h-[90vh] w-full overflow-hidden">

            {/* BACKGROUND */}
            <img

              src={
                featuredBook.cover_i

                  ? `https://covers.openlibrary.org/b/id/${featuredBook.cover_i}-L.jpg`

                  : "https://dummyimage.com/1400x800/111/fff.png&text=BOOKFLIX"
              }

              alt={featuredBook.title}

              className="absolute inset-0 w-full h-full object-cover scale-110 opacity-40"

            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

            {/* CONTEÚDO */}
            <div className="relative z-10 flex items-center h-full px-6 md:px-20">

              <div className="max-w-2xl">

                <p className="uppercase tracking-[0.4em] text-red-500 text-sm mb-5 font-bold">

                  BookFlix Collection

                </p>

                <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">

                  {featuredBook.title}

                </h1>

                <p className="text-gray-300 text-lg md:text-xl leading-8 mb-10">

                  Explore milhares de histórias incríveis,
                  aventuras épicas e mundos inesquecíveis.

                </p>

                {/* BOTÕES */}
                <div className="flex flex-wrap gap-5">

                  {/* VER LIVRO */}
                  <Link
                    to={`/book/${featuredBook.key.replace("/works/", "")}`}
                  >

                    <button className="bg-red-600 hover:bg-red-500 px-10 py-4 rounded-xl text-lg font-bold transition duration-300 hover:scale-105 shadow-lg shadow-red-600/30">

                      Ver Livro

                    </button>

                  </Link>

                  {/* FAVORITOS */}
                  <Link to="/favorites">

                    <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 px-10 py-4 rounded-xl text-lg font-bold transition duration-300 hover:scale-105 border border-white/10">

                      Minha Lista

                    </button>

                  </Link>

                </div>

              </div>

            </div>

          </div>

        )
      }

      {/* CONTEÚDO */}
      <div className="px-6 md:px-10 -mt-24 relative z-20">

        {/* SEARCH */}
        <div className="mb-14">

          <SearchBar
            onSearch={handleSearch}
          />

        </div>

        {/* LOADING */}
        {
          loading ? (

            <div className="flex items-center justify-center py-20">

              <p className="text-xl text-gray-300">

                Carregando livros...

              </p>

            </div>

          ) : (

            <>
              {/* RESULTADOS */}
              {
                search.trim() !== "" ? (

                  books.length > 0 ? (

                    <BookRow
                      title="Resultados da Pesquisa"
                      books={books}
                    />

                  ) : (

                    <div className="flex flex-col items-center justify-center py-20 text-center">

                      <h2 className="text-3xl font-bold text-white mb-4">
                        Livro não encontrado
                      </h2>

                      <p className="text-gray-400 text-lg max-w-md">
                        Não encontramos nenhum livro com esse título.
                        Tente pesquisar por outro nome, autor ou gênero.
                      </p>

                    </div>

                  )

                ) : (

                  <>
                    {recommended.map((category) => (
                      <BookRow
                        key={category.title}
                        title={category.title}
                        books={category.books}
                      />
                    ))}
                  </>

                )
              }

            </>

          )
        }

      </div>
      <Footer />
    </div>

  );

}