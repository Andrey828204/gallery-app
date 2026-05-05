import { useState, useEffect } from "react";
import { fetchPhotos } from "../api/photosApi";

function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);

  // беремо сторінку з localStorage
  const [page, setPage] = useState(() => {
    return Number(localStorage.getItem("page")) || 1;
  });

  useEffect(() => {
    setLoading(true);

    fetchPhotos(page, 4)
      .then((data) => setPhotos(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));

    // зберігаємо сторінку
    localStorage.setItem("page", page);
  }, [page]);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Gallery (page {page})</h2>

      {/* loader */}
      {loading && (
        <p style={{ textAlign: "center" }}>Завантаження...</p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {photos.map((photo) => (
          <div
            key={photo.id}
            style={{
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              background: "#fff",
            }}
          >
            <img
              src={photo.download_url}
              alt={photo.author}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
              }}
            />
            <p style={{ padding: "10px", fontWeight: "bold" }}>
              Автор: {photo.author}
            </p>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button
          onClick={() => setPage((prev) => (prev > 1 ? prev - 1 : 1))}
          style={{
            padding: "10px 15px",
            marginRight: "10px",
            borderRadius: "8px",
            border: "none",
            background: "#ccc",
            cursor: "pointer",
          }}
        >
          Попередні
        </button>

        <button
          onClick={() => setPage((prev) => prev + 1)}
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            border: "none",
            background: "#007bff",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Наступні
        </button>
      </div>
    </div>
  );
}

export default Gallery;