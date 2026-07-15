import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";
import Footer from "../components/Footer";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const darkMode = JSON.parse(localStorage.getItem("darkMode")) || false;

  // Mengambil data favorit saat halaman dibuka
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(data);
  }, []);

  // Menghapus satu buku dari favorit
  const removeFavorite = (title) => {
    const newFavorites = favorites.filter((book) => book.title !== title);

    setFavorites(newFavorites);

    localStorage.setItem("favorites", JSON.stringify(newFavorites));
  };

  return (
    <>
      <Navbar />

      <div
        className={`min-h-screen p-8 ${
          darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
        }`}
      >
        <h1 className="text-4xl font-bold text-center mb-8">❤️ Buku Favorit</h1>

        {favorites.length === 0 ? (
          <p className="text-center text-gray-500">Belum ada buku favorit.</p>
        ) : (
          <div className="flex flex-wrap justify-center gap-5">
            {favorites.map((book, index) => (
              <div key={index} className="w-60">
                <BookCard
                  darkMode={darkMode}
                  cover={book.cover}
                  title={book.title}
                  author={book.author}
                />

                <button
                  onClick={() => removeFavorite(book.title)}
                  className="bg-red-600 text-white w-full py-2 rounded mt-2 hover:bg-red-700 transition"
                >
                  🗑️ Hapus Favorit
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Favorites;
