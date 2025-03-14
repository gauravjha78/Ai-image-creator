import { Cpu, Github, Twitter, Instagram, Mail, ExternalLink, HelpCircle, Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-br from-gray-900 via-indigo-950 to-purple-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white/90 p-2 rounded-full">
                <Cpu className="h-6 w-6 text-indigo-600" />
              </div>
              <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-300">
                DreamCanvas AI
              </h2>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Transform your ideas into stunning visuals with our cutting-edge AI image generation platform. 
              Create beautiful artwork, illustrations, and concepts in seconds.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="flex items-center gap-1.5 text-gray-300 hover:text-purple-300 transition-colors">Home</a></li>
              <li><a href="#" className="flex items-center gap-1.5 text-gray-300 hover:text-purple-300 transition-colors">Explore Gallery</a></li>
              <li><a href="#" className="flex items-center gap-1.5 text-gray-300 hover:text-purple-300 transition-colors">Pricing</a></li>
              <li><a href="#" className="flex items-center gap-1.5 text-gray-300 hover:text-purple-300 transition-colors">AI Models</a></li>
              <li>
                <a href="#" className="flex items-center gap-1.5 text-gray-300 hover:text-purple-300 transition-colors">
                  Blog
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="flex items-center gap-1.5 text-gray-300 hover:text-purple-300 transition-colors">Documentation</a></li>
              <li><a href="#" className="flex items-center gap-1.5 text-gray-300 hover:text-purple-300 transition-colors">API Reference</a></li>
              <li>
                <a href="#" className="flex items-center gap-1.5 text-gray-300 hover:text-purple-300 transition-colors">
                  Help Center
                  <HelpCircle className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-1.5 text-gray-300 hover:text-purple-300 transition-colors">
                  Privacy Policy
                  <Shield className="h-3 w-3" />
                </a>
              </li>
              <li><a href="#" className="flex items-center gap-1.5 text-gray-300 hover:text-purple-300 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Features */}
        <div className="border-t border-gray-800 pt-10 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 hover:bg-white/10 transition-colors">
              <h4 className="text-lg font-medium text-white mb-2">State-of-the-art Models</h4>
              <p className="text-gray-400 text-sm">
                Access the latest AI models like FLUX, Stable Diffusion XL, and many more for your creative projects.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 hover:bg-white/10 transition-colors">
              <h4 className="text-lg font-medium text-white mb-2">High Resolution Output</h4>
              <p className="text-gray-400 text-sm">
                Generate artworks in stunning high definition, perfect for prints, portfolios, and presentations.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 hover:bg-white/10 transition-colors">
              <h4 className="text-lg font-medium text-white mb-2">Fast & Secure</h4>
              <p className="text-gray-400 text-sm">
                Enjoy fast generation times and secure cloud processing to keep your creations safe and private.
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} DreamCanvas AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
