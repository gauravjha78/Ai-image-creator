import React, { useEffect, useState } from "react";

const Gallery = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch(
      "https://api.unsplash.com/photos/random?count=9&query=landscape&client_id=YOUR_UNSPLASH_ACCESS_KEY"
    )
      .then((res) => res.json())
      .then((data) => {
        const imageUrls = data.map((img) => img.urls.regular);
        setImages(imageUrls);
      })
      .catch((err) => console.error("Error fetching images:", err));
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center  w-full text-white font-sans px-6 py-12"
      style={{
        backgroundColor: "#21D4FD",
        backgroundImage: "linear-gradient(19deg, #21D4FD 0%, #B721FF 100%)",
      }}
    >
      {/* Title with animation */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-6 drop-shadow-lg animate-fade-in">
        📸 Stunning Gallery
      </h1>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        {images.length > 0 ? (
          images.map((src, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-2xl shadow-xl bg-white/10 backdrop-blur-md transform transition duration-300 hover:scale-105"
            >
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-56 object-cover rounded-2xl"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white text-lg font-semibold">
                View Image
              </div>
            </div>
          ))
        ) : (
          <p className="text-lg font-medium animate-pulse">Loading images...</p>
        )}
      </div>
    </div>
  );
};

export default Gallery;
