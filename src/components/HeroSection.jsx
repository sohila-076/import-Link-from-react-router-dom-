import React from 'react'
import backgroundImage from '../assets/Image/back.avif'
import oilsImage from '../assets/Image/oilhero.jfif'
import { Link } from 'react-router-dom';
const HeroSection = () => {
  return (
    <section
      className="min-h-screen flex items-center bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="container mx-auto flex flex-col lg:flex-row items-center px-4 bg-black bg-opacity-50 rounded-lg p-8">
       
        <div className="lg:w-1/2 p-6 text-white">
          <h1 className="text-4xl font-bold mb-4">
            The Best Natural Oils and Herbs for Your Wellness
          </h1>
          <p className="mb-6">
            Discover our 100% natural products that help improve your health and beauty.
          </p>
          <Link to="/shop">
          <button className="bg-yellow-400 text-green-900 px-6 py-3 rounded-md font-semibold hover:bg-yellow-700 hover:text-white transition">
            Shop Now
          </button>
          </Link>
        </div>

        {/* Image side */}
        <div className="lg:w-1/2 p-6">
          <img
            src={oilsImage}
            alt="Natural oils and herbs"
            className="w-full object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  )
}

export default HeroSection
