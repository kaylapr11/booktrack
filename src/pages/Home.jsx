import { useEffect, useState } from "react";
import BookCard from "../components/BookCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  // State daftar buku
  const [books, setBooks] = useState([]);

  // Input search
  const [query, setQuery] = useState("harry potter");

  // Search yang digunakan API
  const [search, setSearch] = useState("harry potter");

  // Loading
  const [loading, setLoading] = useState(true);

  // Pagination
  const [page, setPage] = useState(1);

  // Dark Mode
  const [darkMode, setDarkMode] = useState(() => {
    return JSON.parse(localStorage.getItem("darkMode")) || false;
  });

  // Simpan Dark Mode
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  // Debounce Search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  // Kembali ke halaman pertama saat search berubah
  useEffect(() => {
    setPage(1);
  }, [search]);

  // Ambil data API
  useEffect(() => {
    setLoading(true);

    fetch(
      `https://openlibrary.org/search.json?q=${search}&page=${page}&limit=12`,
    )
      .then((response) => response.json())
      .then((data) => {
        setBooks(data.docs || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [search, page]);

  return (
    <>
      <Navbar />

      <div
        className={`min-h-screen p-8 transition-all duration-300 ${
          darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
        }`}
      >
        {/* Judul */}
        <h1 className="text-4xl font-bold text-center mb-6">📚 BookTrack</h1>

        {/* Dark Mode */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg transition"
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* Search */}
        <div className="flex justify-center mb-8">
          <input
            type="text"
            placeholder="Cari buku..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`w-80 rounded-lg p-3 border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              darkMode
                ? "bg-gray-800 text-white border-gray-600"
                : "bg-white text-black border-gray-300"
            }`}
          />
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center mt-16">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
          </div>
        )}

        {/* Buku tidak ditemukan */}
        {!loading && books.filter((book) => book.cover_i).length === 0 && (
          <div className="text-center mt-10">
            <h2 className="text-2xl font-bold">😥 Buku tidak ditemukan</h2>

            <p className="mt-2">Coba gunakan kata kunci lain.</p>
          </div>
        )}

        {/* Daftar Buku */}
        {!loading && (
          <>
            <div className="flex flex-wrap justify-center gap-5">
              {books
                .filter((book) => book.cover_i)
                .map((book, index) => (
                  <BookCard
                    key={index}
                    darkMode={darkMode}
                    workKey={book.key}
                    title={book.title}
                    author={
                      book.author_name
                        ? book.author_name[0]
                        : "Penulis tidak diketahui"
                    }
                    year={book.first_publish_year || "-"}
                    language={book.language ? book.language[0] : "-"}
                    publisher={book.publisher ? book.publisher[0] : "-"}
                    cover={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  />
                ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-4 mt-10">
              <button
                onClick={() => page > 1 && setPage(page - 1)}
                disabled={page === 1}
                className={`px-5 py-2 rounded-lg ${
                  page === 1
                    ? "bg-gray-400 cursor-not-allowed text-white"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                ⬅ Previous
              </button>

              <div
                className={`px-5 py-2 rounded-lg font-bold ${
                  darkMode ? "bg-gray-700 text-white" : "bg-white shadow"
                }`}
              >
                Halaman {page}
              </div>

              <button
                onClick={() => setPage(page + 1)}
                className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
              >
                Next ➡
              </button>
            </div>
          </>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Home;
