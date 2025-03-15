import { Cpu, Github, Twitter, Instagram, Mail, Sparkles, HelpCircle, Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative w-full py-20 px-6 md:px-12 bg-gradient-to-br from-[#1E1A3B] via-[#2A1E5C] to-[#3B226D] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
        
        {/* ✅ Logo & Socials - Improved Layout */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between mb-12">
          
          {/* Logo with Depth & Glow */}
          <div className="flex items-center gap-5">
            <div className="relative group">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 opacity-80"></div>
                <div className="absolute inset-[2px] bg-white dark:bg-slate-900 rounded-lg flex items-center justify-center">
                  <div className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 font-extrabold text-2xl">
                    D
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
                DreamCanvas
                <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white text-sm px-3 py-1 rounded-full font-medium shadow-md">
                  AI
                </span>
                <Sparkles className="w-5 h-5 text-indigo-400" />
              </h1>
              <p className="text-base text-gray-300 mt-1">
                Transform imagination into stunning visuals.
              </p>
            </div>
          </div>

          {/* Social Media Links - Animated Hover Effect */}
          <div className="flex space-x-5 mt-8 md:mt-0">
            {[
              { icon: <Github className="h-6 w-6" />, href: '#' },
              { icon: <Twitter className="h-6 w-6" />, href: '#' },
              { icon: <Instagram className="h-6 w-6" />, href: '#' },
              { icon: <Mail className="h-6 w-6" />, href: '#' },
            ].map(({ icon, href }, idx) => (
              <a
                key={idx}
                href={href}
                className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300 shadow-lg transform hover:-translate-y-1"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* ✅ Features Section (Glassmorphism with Depth) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'AI-Powered Models',
              description: 'Access cutting-edge AI models like FLUX, Stable Diffusion XL, and more.',
              icon: <Cpu className="w-6 h-6 text-indigo-400" />,
            },
            {
              title: 'Support & Documentation',
              description: 'Comprehensive guides & support to get you started quickly.',
              icon: <HelpCircle className="w-6 h-6 text-indigo-400" />,
            },
            {
              title: 'Secure & Private',
              description: 'Your data and artwork are always safe with our encryption.',
              icon: <Shield className="w-6 h-6 text-indigo-400" />,
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl transition-all duration-300 hover:bg-white/15 group"
            >
              <div className="absolute -top-5 left-5 h-10 w-10 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h4 className="text-xl font-semibold text-white mt-6 flex items-center gap-2">
                {item.title}
              </h4>
              <p className="text-gray-300 text-sm mt-2">{item.description}</p>
            </div>
          ))}
        </div>

        {/* ✅ Copyright */}
        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} DreamCanvas AI. All rights reserved.
        </div>
      </div>

      {/* Background Glow Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-20 h-72 w-72 bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-500 opacity-30 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 right-0 h-80 w-80 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 opacity-25 rounded-full blur-[120px]"></div>
      </div>
    </footer>
  );
};

export default Footer;
