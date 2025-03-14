import React from 'react'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import FeaturesSection from './components/FeaturesSection'
import PricingSection from './components/PricingSection'

const App = () => {
  return (
    <div className="min-h-screen flex flex-col items-center text-gray-800 font-sans">
      <Header />
      <Home />
      <FeaturesSection/>
      <PricingSection/>
      <Footer/>
    </div>
  )
}

export default App
