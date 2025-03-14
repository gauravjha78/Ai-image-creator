import React from 'react';

const Loader = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="relative w-12 h-12">
        {/* Outer ring */}
        <div className="absolute inset-0 border-4 border-gray-200 border-opacity-50 rounded-full"></div>
        
        {/* Spinning gradient border */}
        <div className="absolute inset-0 border-t-4 border-blue-500 rounded-full animate-spin"></div>
        
        {/* Inner pulse */}
        <div className="absolute inset-2 bg-blue-500 bg-opacity-20 rounded-full animate-pulse"></div>
        
        {/* Center dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Loader;