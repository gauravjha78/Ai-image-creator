import React from "react";
import preview1 from "../../public/Images/preview (1).webp";
import preview2 from "../../public/Images/preview (2).webp";
import preview3 from "../../public/Images/preview (3).webp";
import preview4 from "../../public/Images/preview (4).webp";
import preview5 from "../../public/Images/preview (5).webp";
import preview6 from "../../public/Images/preview (6).webp";
import preview7 from "../../public/Images/preview (7).webp";
import preview8 from "../../public/Images/preview (8).webp";
import preview9 from "../../public/Images/preview (9).webp";
import preview10 from "../../public/Images/preview (10).webp";
import preview11 from "../../public/Images/preview (11).webp";
import preview12 from "../../public/Images/preview (12).webp";
import preview13 from "../../public/Images/preview (13).webp";
import preview14 from "../../public/Images/preview (14).webp";
import preview15 from "../../public/Images/preview (15).webp";
import preview16 from "../../public/Images/preview (16).webp";

const images = [
  preview1, preview2, preview3, preview4, preview5, preview6,
  preview7, preview8, preview9, preview10, preview11, preview12,
  preview13, preview14, preview15, preview16
];

const Gallery = () => {
  const downloadImage = (src) => {
    const link = document.createElement("a");
    link.href = src;
    link.download = src.split("/").pop() || "image.webp";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center w-full text-white font-sans px-6 py-12"
      style={{
        backgroundColor: "#21D4FD",
        backgroundImage: "linear-gradient(19deg, #21D4FD 0%, #B721FF 100%)",
      }}
    >
      {/* Title with Glow Effect */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
        📸 Stunning Gallery
      </h1>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        {images.map((src, index) => (
          <div
            key={index}
            className="relative group overflow-hidden rounded-3xl shadow-lg backdrop-blur-lg transform transition duration-300 hover:scale-105 bg-white/10 border border-white/20"
          >
            <img
              src={src}
              alt={`Gallery ${index + 1}`}
              className="w-full h-56 object-cover rounded-3xl transition duration-300 group-hover:opacity-80"
              loading="lazy"
            />
            {/* Overlay with Stylish Download Button */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <button
                onClick={() => downloadImage(src)}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-600 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-transform transform hover:scale-105 flex items-center gap-2"
              >
                ⬇ Download Image
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Neon Effect CSS */}
      <style>
        {`
          .neon-text {
            text-shadow: 0 0 8px rgba(255, 255, 255, 0.9),
                         0 0 16px rgba(255, 255, 255, 0.8),
                         0 0 32px rgba(183, 33, 255, 0.7),
                         0 0 64px rgba(183, 33, 255, 0.6);
          }
        `}
      </style>
    </div>
  );
};

export default Gallery;
