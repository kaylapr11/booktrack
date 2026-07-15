import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Detail() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  const darkMode = JSON.parse(localStorage.getItem("darkMode")) || false;

  // Status favorit
  const [isFavorite, setIsFavorite] = useState(() => {
    if (!state) return false;

    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    return favorites.some((book) => book.title === state.title);
  });

  useEffect(() => {
    if (!state?.workKey) {
      setLoading(false);
      return;
    }

    fetch(`https://openlibrary.org${state.workKey}.json`)
      .then((res) => res.json())
      .then((data) => {
        setDetail(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [state]);

  // Tambah Favorit
  const saveFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFavorite) {
      alert("Buku sudah ada di favorit!");
      return;
    }

    favorites.push({
      cover: state.cover,
      title: state.title,
      author: state.author,
      year: state.year,
      language: state.language,
      publisher: state.publisher,
      workKey: state.workKey,
    });

    localStorage.setItem("favorites", JSON.stringify(favorites));

    setIsFavorite(true);

    // Update Navbar
    window.dispatchEvent(new Event("favoriteChanged"));

    alert("Buku berhasil ditambahkan ke favorit!");
  };

  if (!state) {
    return (
      <>
        <Navbar />

        <div
          className={`min-h-screen flex justify-center items-center ${
            darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
          }`}
        >
          Data buku tidak ditemukan.
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div
        className={`min-h-screen p-8 transition-all duration-300 ${
          darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
        }`}
      >
        <button
          onClick={() => navigate(-1)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg mb-8 transition"
        >
          ← Kembali
        </button>

        {loading ? (
          <div className="flex justify-center mt-20">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
          </div>
        ) : (
          <div
            className={`max-w-6xl mx-auto rounded-xl shadow-xl p-8 flex flex-col md:flex-row gap-10 ${
              darkMode ? "bg-gray-800" : "bg-white"
            }`}
          >
            {/* Cover */}
            <div className="flex justify-center">
              <img
                src={state.cover}
                alt={state.title}
                className="w-72 md:w-80 rounded-xl shadow-lg hover:scale-105 transition duration-300"
                onError={(e) => {
                  e.target.src = "https://placehold.co/300x450?text=No+Cover";
                }}
              />
            </div>

            {/* Informasi */}
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
                <h1 className="text-4xl font-bold">{state.title}</h1>

                <button
                  onClick={saveFavorite}
                  className={`px-5 py-3 rounded-lg text-white transition ${
                    isFavorite ? "bg-green-600" : "bg-red-500 hover:bg-red-600"
                  }`}
                >
                  {isFavorite ? "✅ Sudah Favorit" : "❤️ Tambah Favorit"}
                </button>
              </div>

              <div className="space-y-4 text-lg">
                <p>
                  <strong>✍️ Penulis :</strong> {state.author}
                </p>

                <p>
                  <strong>📅 Tahun Terbit :</strong> {state.year}
                </p>

                <p>
                  <strong>🌍 Bahasa :</strong> {state.language}
                </p>

                <p>
                  <strong>🏢 Publisher :</strong> {state.publisher}
                </p>

                <p>
                  <strong>📚 Revisi :</strong> {detail?.revision || "-"}
                </p>

                <div className="mt-8">
                  <h2 className="text-2xl font-bold mb-3">📝 Deskripsi</h2>

                  <p className="leading-8 text-justify">
                    {detail?.description
                      ? typeof detail.description === "string"
                        ? detail.description
                        : detail.description.value
                      : "Deskripsi belum tersedia."}
                  </p>
                </div>

                <div className="mt-8">
                  <h2 className="text-2xl font-bold mb-3">🏷️ Subject</h2>

                  <div className="flex flex-wrap gap-2">
                    {detail?.subjects ? (
                      detail.subjects.slice(0, 10).map((subject, index) => (
                        <span
                          key={index}
                          className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm"
                        >
                          {subject}
                        </span>
                      ))
                    ) : (
                      <p>Tidak ada subject.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Detail;
