import React from 'react';

const PricingSection = () => {
  return (
    <section className="mb-20">
      <h3 className="text-2xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600">
        Simple, Transparent Pricing
      </h3>
      <p className="text-center text-gray-600 max-w-xl mx-auto mb-12">
        Choose the plan that fits your creative needs. All plans include access to our core AI models.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Starter Plan */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
          <div className="mb-4">
            <h4 className="text-xl font-semibold text-gray-800">Starter</h4>
            <p className="text-gray-500 text-sm">For casual creators</p>
          </div>
          <div className="mb-6">
            <span className="text-3xl font-bold text-gray-900">$9</span>
            <span className="text-gray-500">/month</span>
          </div>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-gray-700">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 text-xs">✓</span>
              </div>
              <span>100 generations per month</span>
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 text-xs">✓</span>
              </div>
              <span>Standard resolution exports</span>
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 text-xs">✓</span>
              </div>
              <span>Basic models access</span>
            </li>
          </ul>
          <button className="w-full py-2 px-4 bg-indigo-100 text-indigo-700 hover:bg-indigo-200 rounded-lg font-medium transition-colors">
            Get Started
          </button>
        </div>

        {/* Pro Plan */}
        <div className="bg-gradient-to-b from-indigo-50 to-white p-6 rounded-xl shadow-xl border border-indigo-200 hover:shadow-2xl transition-shadow relative">
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            Most Popular
          </div>
          <div className="mb-4">
            <h4 className="text-xl font-semibold text-gray-800">Pro</h4>
            <p className="text-gray-500 text-sm">For serious artists</p>
          </div>
          <div className="mb-6">
            <span className="text-3xl font-bold text-gray-900">$24</span>
            <span className="text-gray-500">/month</span>
          </div>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-gray-700">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 text-xs">✓</span>
              </div>
              <span>500 generations per month</span>
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 text-xs">✓</span>
              </div>
              <span>HD resolution exports</span>
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 text-xs">✓</span>
              </div>
              <span>All models access</span>
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 text-xs">✓</span>
              </div>
              <span>Priority processing</span>
            </li>
          </ul>
          <button className="w-full py-2 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-lg font-medium transition-colors shadow-md hover:shadow-lg">
            Get Started
          </button>
        </div>

        {/* Business Plan */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
          <div className="mb-4">
            <h4 className="text-xl font-semibold text-gray-800">Business</h4>
            <p className="text-gray-500 text-sm">For teams & enterprises</p>
          </div>
          <div className="mb-6">
            <span className="text-3xl font-bold text-gray-900">$79</span>
            <span className="text-gray-500">/month</span>
          </div>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-gray-700">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 text-xs">✓</span>
              </div>
              <span>2,000 generations per month</span>
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 text-xs">✓</span>
              </div>
              <span>Ultra HD resolution exports</span>
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 text-xs">✓</span>
              </div>
              <span>All models + beta access</span>
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 text-xs">✓</span>
              </div>
              <span>API access & team seats</span>
            </li>
          </ul>
          <button className="w-full py-2 px-4 bg-indigo-100 text-indigo-700 hover:bg-indigo-200 rounded-lg font-medium transition-colors">
            Contact Sales
          </button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
