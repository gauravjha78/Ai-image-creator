import React, { useState } from "react";
import Loader from "../components/Loader";
import { Camera, Download, Sparkles } from "lucide-react";

// Updated model options with their API routes
const models = [
  { name: "FLUX.1-dev", route: "black-forest-labs/FLUX.1-dev" },
  { name: "FLUX1-schnell", route: "black-forest-labs/FLUX1-schnell" },
  {
    name: "StableDiffusion XL",
    route: "stabilityai/stable-diffusion-xl-base-1.0",
  },
  { name: "StableDiffusion v1.5", route: "runwayml/stable-diffusion-v1-5" },
  { name: "Openjourney", route: "prompthero/openjourney" },
  { name: "DALL-E", route: "dalle-mini/dalle-mini" },
];

// Updated aspect ratio options with their dimension values
const sizes = [
  { name: "Square (1:1)", width: 1024, height: 1024 },
  { name: "Landscape (16:9)", width: 1024, height: 576 },
  { name: "Portrait (9:16)", width: 576, height: 1024 },
];

// Updated count options
const counts = [1, 2, 3, 4];

const Home = () => {
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState(models[0]);
  const [size, setSize] = useState(sizes[0]);
  const [numImages, setNumImages] = useState(counts[3]);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [generationComplete, setGenerationComplete] = useState(false);
  const [generatingIndexes, setGeneratingIndexes] = useState([]);

  const generateImages = async () => {
    if (!prompt) {
      setError("Please enter a prompt!");
      return;
    }

    setLoading(true);
    setImages([]);
    setError("");
    setGenerationComplete(false);

    // Create placeholder frames for all images
    const placeholders = Array(numImages)
      .fill(null)
      .map((_, idx) => ({
        id: `placeholder-${idx}`,
        url: null,
        blob: null,
        fileName: null,
        loading: true,
      }));

    // Set initial placeholders
    setImages(placeholders);

    try {
      // Generate the requested number of images individually
      for (let i = 0; i < numImages; i++) {
        setGeneratingIndexes((prev) => [...prev, i]);

        // Add a random seed to make each image unique
        const randomSeed = Math.floor(Math.random() * 1000000);

        const response = await fetch(
          `https://router.huggingface.co/hf-inference/models/${model.route}`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_API_URL}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              inputs: prompt,
              options: {
                wait_for_model: true,
                seed: randomSeed,
                width: size.width,
                height: size.height,
              },
            }),
          }
        );

        if (!response.ok)
          throw new Error(`Generation failed: ${response.statusText}`);

        const blob = await response.blob();
        const imageUrl = URL.createObjectURL(blob);

        // Update this specific image in the array
        setImages((currentImages) => {
          const newImages = [...currentImages];
          newImages[i] = {
            id: `image-${i}-${Date.now()}`,
            url: imageUrl,
            blob: blob,
            fileName: `ai-image-${model.name
              .toLowerCase()
              .replace(/\s+/g, "-")}-${Date.now()}-${i}.png`,
            loading: false,
          };
          return newImages;
        });

        // Remove this index from generating indexes
        setGeneratingIndexes((prev) => prev.filter((idx) => idx !== i));
      }

      setGenerationComplete(true);
    } catch (error) {
      console.error("Error generating images:", error);
      setError(error.message);

      // Mark any remaining placeholders as failed
      setImages((currentImages) =>
        currentImages.map((img) =>
          img.loading ? { ...img, loading: false, failed: true } : img
        )
      );
    } finally {
      setLoading(false);
      setGeneratingIndexes([]);
    }
  };

  // Handler for model selection
  const handleModelChange = (e) => {
    const selectedModel = models.find((m) => m.name === e.target.value);
    setModel(selectedModel);
  };

  // Handler for size selection
  const handleSizeChange = (e) => {
    const selectedSize = sizes.find((s) => s.name === e.target.value);
    setSize(selectedSize);
  };

  // Handler for image download
  const handleDownload = (imageData) => {
    if (!imageData.blob) return;

    const link = document.createElement("a");
    link.href = URL.createObjectURL(imageData.blob);
    link.download = imageData.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handler to download all images as zip
  const handleDownloadAll = async () => {
    // Filter out placeholders or failed images
    const completedImages = images.filter((img) => img.blob !== null);

    if (completedImages.length === 0) return;

    // If only one image, just download it directly
    if (completedImages.length === 1) {
      handleDownload(completedImages[0]);
      return;
    }

    try {
      // For multiple images, we'd ideally use JSZip, but for simplicity, download them one by one
      for (let image of completedImages) {
        handleDownload(image);
        // Small delay to prevent browser from blocking multiple downloads
        await new Promise((r) => setTimeout(r, 300));
      }
    } catch (error) {
      console.error("Error downloading images:", error);
      setError("Failed to download images. Please try again.");
    }
  };

  // Helper function to determine the aspect ratio class
  const getAspectRatioClass = () => {
    if (size.name.includes("Square")) return "aspect-square";
    if (size.name.includes("Landscape")) return "aspect-video";
    return "aspect-[9/16]";
  };

  return (
   <section className="w-full  h-auto flex items-center justify-center bg-gradient-to-br from-[#1E1A3B] via-[#2A1E5C] to-[#3B226D] text-white overflow-hidden pb-10">  
      <div className="flex  flex-col w-full max-w-6xl p-8   mrounded-3xl bg-gradient-to-br from-white/90 to-white/70 shadow-2xl backdrop-blur-md mt-20 rounded-2xl border border-white/20 justify-center">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-8 h-8 text-purple-600" />

          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-700 ">
            Dream Creator
          </h2>
        </div>

        <div className="mb-6">
          <p className="text-gray-600 text-sm mb-2">
            Transform your imagination into stunning visuals
          </p>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your image idea in detail... (e.g. 'A futuristic city with flying cars and neon lights at night')"
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none mb-2 resize-none shadow-sm text-gray-800"
            rows={4}
          />
          <div className="flex justify-end">
            <span className="text-xs text-gray-500">
              {prompt.length} characters
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Model Selection Dropdown */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-2">
              AI Model
            </label>
            <div className="relative">
              <select
                value={model.name}
                onChange={handleModelChange}
                className="w-full p-3 pl-4 pr-8 rounded-lg border border-gray-300 bg-white text-gray-800 appearance-none focus:ring-2 focus:ring-purple-400 focus:outline-none shadow-sm hover:border-purple-300 transition-colors"
              >
                {models.map((m) => (
                  <option key={m.name}>{m.name}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-gray-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Number of Images Dropdown */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-2">
              Image Count
            </label>
            <div className="relative">
              <select
                value={numImages}
                onChange={(e) => setNumImages(Number(e.target.value))}
                className="w-full p-3 pl-4 pr-8 rounded-lg border border-gray-300 bg-white text-gray-800 appearance-none focus:ring-2 focus:ring-purple-400 focus:outline-none shadow-sm hover:border-purple-300 transition-colors"
              >
                {counts.map((c) => (
                  <option key={c} value={c}>
                    {c} {c === 1 ? "Image" : "Images"}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-gray-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Aspect Ratio Dropdown */}
          <div className="flex flex-col ">
            <label className="text-sm font-medium text-gray-700 mb-2">
              Aspect Ratio
            </label>
            <div className="relative">
              <select
                value={size.name}
                onChange={handleSizeChange}
                className="w-full p-3 pl-4 pr-8 rounded-lg border border-gray-300 bg-white text-gray-800 appearance-none focus:ring-2 focus:ring-purple-400 focus:outline-none shadow-sm hover:border-purple-300 transition-colors"
              >
                {sizes.map((s) => (
                  <option key={s.name}>{s.name}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-gray-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded shadow-sm">
            <p>{error}</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={generateImages}
            disabled={loading}
            className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-2 shadow-md backdrop-blur-md transition-all duration-300 ease-in-out 
  hover:brightness-110 hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex-1"
          >
            {loading ? (
              <>
                <Loader />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Camera className="w-5 h-5" />
                <span>Create Image{numImages > 1 ? "s" : ""}</span>
              </>
            )}
          </button>

          {images.some((img) => img.blob !== null) && (
            <button
              onClick={handleDownloadAll}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg transform transition-transform hover:scale-105"
            >
              <Download className="w-5 h-5" />
              <span>
                Download{" "}
                {images.filter((img) => img.blob !== null).length > 1
                  ? "All"
                  : ""}
              </span>
            </button>
          )}
        </div>

        {images.length > 0 && (
          <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              {generationComplete
                ? "Your Creations"
                : "Generating Your Images..."}
            </h3>
            <div
              className={`grid grid-cols-1 ${
                images.length > 1 ? "sm:grid-cols-2" : ""
              } ${images.length > 2 ? "lg:grid-cols-4" : ""} gap-6`}
            >
              {images.map((img, idx) => (
                <div
                  key={img.id || `img-${idx}`}
                  className={`group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 bg-white`}
                >
                  {img.loading ? (
                    // Placeholder with loader
                    <div
                      className={`${getAspectRatioClass()} bg-gray-100 flex flex-col items-center justify-center p-4 `}
                    >
                      <Loader size="large" />
                      <p className="text-gray-500 text-sm mt-4">
                        Creating image {idx + 1}...
                      </p>
                    </div>
                  ) : img.failed ? (
                    // Failed image placeholder
                    <div
                      className={`${getAspectRatioClass()} bg-gray-100 flex flex-col items-center justify-center p-4 `}
                    >
                      <div className="text-red-500 mb-2">
                        <svg
                          className="w-10 h-10"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                          />
                        </svg>
                      </div>
                      <p className="text-gray-700 text-center">
                        Generation failed
                      </p>
                    </div>
                  ) : (
                    // Successfully generated image
                    <>
                      <img
                        src={img.url}
                        alt={`Generated image ${idx + 1}`}
                        className={`w-full h-auto object-cover ${getAspectRatioClass()}`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                        <button
                          onClick={() => handleDownload(img)}
                          className="bg-white/90 hover:bg-white text-gray-800 font-medium py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download</span>
                        </button>
                      </div>
                      <div className="absolute top-2 right-2">
                        <button
                          onClick={() => handleDownload(img)}
                          className="bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md hover:shadow-lg transition-all duration-200"
                          title="Download image"
                        >
                          <Download className="w-5 h-5" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {generationComplete &&
          images.some((img) => !img.loading && !img.failed) && (
            <div className="mt-6 bg-indigo-50 border border-indigo-200 rounded-lg p-4 text-indigo-800 flex items-start gap-3">
              <div className="bg-indigo-100 rounded-full p-2 mt-1">
                <Sparkles className="w-4 h-4 text-indigo-600" />
              </div>
              <div>
                <p className="font-medium">Success! Your images are ready.</p>
                <p className="text-sm mt-1">
                  Click the download button on any image or use the "Download
                  All" button to save your creations.
                </p>
              </div>
            </div>
          )}
      </div>
    </section>
  );
};

export default Home;
