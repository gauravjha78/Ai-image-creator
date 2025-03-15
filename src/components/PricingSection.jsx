import React from "react";
import { CheckCircle } from "lucide-react";

const PricingSection = () => {
  return (
    <section className="relative w-full py-20 px-6 md:px-12 bg-[#0A0A0A] overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 left-0 h-96 w-96 bg-purple-500 opacity-30 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-0 h-96 w-96 bg-blue-500 opacity-30 rounded-full blur-[140px]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <h3 className="text-4xl font-extrabold text-white">
          Simple, Transparent Pricing
        </h3>
        <p className="text-gray-400 text-lg max-w-xl mx-auto mt-3">
          Choose the plan that fits your creative needs. All plans include access to our core AI models.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12 max-w-6xl mx-auto">
        {[
          {
            title: "Starter",
            subtitle: "For casual creators",
            price: "$9",
            features: [
              "100 generations per month",
              "Standard resolution exports",
              "Basic models access",
            ],
            gradient: "bg-gray-900",
            border: "border-gray-700",
            textColor: "text-gray-300",
          },
          {
            title: "Pro",
            subtitle: "For serious artists",
            price: "$24",
            features: [
              "500 generations per month",
              "HD resolution exports",
              "All models access",
              "Priority processing",
            ],
            gradient: "bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600",
            border: "border-indigo-400",
            textColor: "text-white",
            popular: true,
          },
          {
            title: "Business",
            subtitle: "For teams & enterprises",
            price: "$79",
            features: [
              "2,000 generations per month",
              "Ultra HD resolution exports",
              "All models + beta access",
              "API access & team seats",
            ],
            gradient: "bg-gray-900",
            border: "border-gray-700",
            textColor: "text-gray-300",
          },
        ].map((plan, idx) => (
          <div
            key={idx}
            className={`relative p-8 rounded-2xl shadow-lg border ${plan.border} ${plan.gradient} transition-all duration-300 transform hover:scale-105`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                Most Popular
              </div>
            )}

            <div className="mb-6">
              <h4 className={`text-2xl font-semibold ${plan.textColor}`}>{plan.title}</h4>
              <p className="text-gray-400 text-sm">{plan.subtitle}</p>
            </div>

            <div className="mb-6">
              <span className={`text-4xl font-extrabold ${plan.textColor}`}>{plan.price}</span>
              <span className="text-gray-400 text-lg">/month</span>
            </div>

            <ul className="space-y-4 mb-8">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button
              className={`w-full py-3 text-lg font-medium rounded-xl transition-all duration-300 ${
                plan.popular
                  ? "bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white shadow-lg"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600"
              }`}
            >
              {plan.popular ? "Get Started" : "Contact Sales"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PricingSection;
