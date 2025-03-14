import React from 'react';
import { Wand2, ImageIcon, Zap, PaintBucket, Layers, SparklesIcon } from 'lucide-react';

const FeaturesSection = () => {
  return (
    <section className="py-16 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500 opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500 opacity-10 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto">
        {/* Enhanced heading with animation */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-4">
            Unlock Your Creativity
          </span>
          <h2 className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 animate-gradient">
            Powerful Features for Creative Minds
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our platform combines cutting-edge AI technology with intuitive tools to help you bring your imagination to life.
          </p>
        </div>
        
        {/* Enhanced feature cards with hover effects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:border-indigo-200 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-8 h-8 ${feature.iconColor}`} />
              </div>
              <h4 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-indigo-600 transition-colors">
                {feature.title}
              </h4>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Additional feature highlight */}
        <div className="mt-16 bg-gradient-to-r from-indigo-50 to-blue-50 p-8 rounded-2xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-6 md:mb-0 md:pr-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to transform your creative workflow?</h3>
              <p className="text-gray-600 mb-6">Our platform integrates seamlessly with your existing tools, making it easier than ever to bring your ideas to life.</p>
              <button className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                Get Started Now
              </button>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                    <SparklesIcon className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="font-medium text-gray-800">24/7 Support</span>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                    <Layers className="w-5 h-5 text-orange-600" />
                  </div>
                  <span className="font-medium text-gray-800">Unlimited Exports</span>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center mr-3">
                    <PaintBucket className="w-5 h-5 text-pink-600" />
                  </div>
                  <span className="font-medium text-gray-800">Style Controls</span>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center mr-3">
                    <Zap className="w-5 h-5 text-teal-600" />
                  </div>
                  <span className="font-medium text-gray-800">Batch Processing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Feature data
const features = [
  {
    icon: Wand2,
    title: "Advanced AI Models",
    description: "Access state-of-the-art AI image generation models with fine-tuned controls for professional results every time.",
    bgColor: "bg-indigo-100",
    iconColor: "text-indigo-600"
  },
  {
    icon: ImageIcon,
    title: "HD Exports",
    description: "Download your creations in ultra-high resolution formats perfect for prints, digital displays, and commercial use.",
    bgColor: "bg-purple-100",
    iconColor: "text-purple-600"
  },
  {
    icon: Zap,
    title: "Lightning-Fast Generation",
    description: "Create stunning AI artwork in seconds with our optimized infrastructure and parallel processing technology.",
    bgColor: "bg-blue-100",
    iconColor: "text-blue-600"
  },
  {
    icon: PaintBucket,
    title: "Style Customization",
    description: "Fine-tune every aspect of your creations with precise style controls, color palettes, and composition tools.",
    bgColor: "bg-pink-100",
    iconColor: "text-pink-600"
  },
  {
    icon: Layers,
    title: "Smart Editing",
    description: "Refine your images with AI-powered editing tools that understand context and preserve your creative intent.",
    bgColor: "bg-amber-100",
    iconColor: "text-amber-600"
  },
  {
    icon: SparklesIcon,
    title: "Unlimited Inspiration",
    description: "Never run out of ideas with our AI-powered suggestion engine that adapts to your unique style and preferences.",
    bgColor: "bg-teal-100",
    iconColor: "text-teal-600"
  }
];

export default FeaturesSection;