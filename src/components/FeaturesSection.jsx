import React from "react";
import { Wand2, ImageIcon, Zap, PaintBucket, Layers, SparklesIcon } from "lucide-react";

const FeaturesSection = () => {
  return (
    <section className="relative  w-full py-20 px-6 md:px-12 bg-gradient-to-br from-[#1E1A3B] via-[#2A1E5C] to-[#3B226D] text-white overflow-hidden">
      {/* Background Glows */}
      <div className="absolute -top-40 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-purple-500 opacity-30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500 opacity-20 rounded-full blur-2xl"></div>

      <div className="relative max-w-6xl mx-auto text-center">
        {/* Section Header */}
        <span className="inline-block px-5 py-2 bg-indigo-600/20 text-indigo-300 rounded-full text-sm font-medium tracking-wide mb-6">
          Unlock Your Creativity
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-300">
          Powerful Features for Creative Minds
        </h2>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto mt-4">
          Leverage AI-driven tools and intuitive design features to bring your imagination to life with ease.
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-xl bg-[#2A1E5C] shadow-xl border border-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:border-indigo-400"
            >
              <div
                className={`w-16 h-16 ${feature.bgColor} rounded-xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform`}
              >
                <feature.icon className={`w-8 h-8 ${feature.iconColor}`} />
              </div>
              <h4 className="text-xl font-semibold mb-3 text-white group-hover:text-indigo-300 transition-colors">
                {feature.title}
              </h4>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 p-8 rounded-xl bg-gradient-to-r from-indigo-500/10 to-blue-500/10 backdrop-blur-lg border border-white/10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 text-left">
              <h3 className="text-2xl font-bold text-white mb-4">
                Ready to transform your creative workflow?
              </h3>
              <p className="text-gray-300 mb-6">
                Experience seamless AI-powered creativity like never before.
              </p>
              <button className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-lg transition-colors">
                Get Started Now
              </button>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-6 mt-8 md:mt-0">
              {highlights.map((highlight, idx) => (
                <div key={idx} className="bg-white/10 p-4 rounded-lg shadow flex items-center">
                  <div className={`w-10 h-10 ${highlight.bgColor} rounded-lg flex items-center justify-center mr-3`}>
                    <highlight.icon className={`w-6 h-6 ${highlight.iconColor}`} />
                  </div>
                  <span className="font-medium text-white">{highlight.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Features Data
const features = [
  {
    icon: Wand2,
    title: "Advanced AI Models",
    description: "Access state-of-the-art AI image generation models with precision control.",
    bgColor: "bg-indigo-600",
    iconColor: "text-white",
  },
  {
    icon: ImageIcon,
    title: "HD Exports",
    description: "Download high-resolution images perfect for professional use.",
    bgColor: "bg-purple-600",
    iconColor: "text-white",
  },
  {
    icon: Zap,
    title: "Lightning-Fast Generation",
    description: "Create stunning AI artwork in seconds with high-speed processing.",
    bgColor: "bg-blue-600",
    iconColor: "text-white",
  },
  {
    icon: PaintBucket,
    title: "Style Customization",
    description: "Fine-tune your creations with style and color controls.",
    bgColor: "bg-pink-600",
    iconColor: "text-white",
  },
  {
    icon: Layers,
    title: "Smart Editing",
    description: "AI-powered tools help you refine images while maintaining quality.",
    bgColor: "bg-amber-600",
    iconColor: "text-white",
  },
  {
    icon: SparklesIcon,
    title: "Unlimited Inspiration",
    description: "AI-generated ideas tailored to your unique style.",
    bgColor: "bg-teal-600",
    iconColor: "text-white",
  },
];

// Additional Highlights
const highlights = [
  { icon: SparklesIcon, text: "24/7 Support", bgColor: "bg-green-600", iconColor: "text-white" },
  { icon: Layers, text: "Unlimited Exports", bgColor: "bg-orange-600", iconColor: "text-white" },
  { icon: PaintBucket, text: "Style Controls", bgColor: "bg-pink-600", iconColor: "text-white" },
  { icon: Zap, text: "Batch Processing", bgColor: "bg-teal-600", iconColor: "text-white" },
];

export default FeaturesSection;
