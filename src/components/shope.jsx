
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaHeart, FaShoppingCart, FaStar, FaStarHalfAlt, FaTimes } from "react-icons/fa";

import { products } from "./data";
import { useCart, CartProvider } from "./shopetext";

const ProductsPage = () => {
  const { cart, favorites, addToCart, addToFavorites, removeFromCart, removeFromFavorites } = useCart();

  const [showCart, setShowCart] = useState(false);
  const [showFavs, setShowFavs] = useState(false);

  return (
    <main className="min-h-screen py-10 px-6 relative mt-30 bg-white text-gray-900 pt-28 mt-90">
      <div className="flex justify-end gap-4 mb-8 pr-4 mt-90">
        <button onClick={() => setShowFavs(!showFavs)} className="relative">
          <FaHeart className="text-pink-600" size={25} />
          <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full px-1">
            {favorites.length}
          </span>
        </button>
        <button onClick={() => setShowCart(!showCart)} className="relative">
          <FaShoppingCart className="text-emerald-600" size={25} />
          <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs rounded-full px-1">
            {cart.length}
          </span>
        </button>
      </div>

      {showFavs && (
        <div className="absolute top-20 right-4 bg-white border rounded-2xl p-4 shadow-lg w-72 z-50 text-gray-900 ">
          <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold mb-2 text-sky-700">Favorites</h3>
          <button onClick={()=>setShowFavs(false)}className="text-gry-500 hover:text-red-600">
            <FaTimes/>
          </button>
          </div>
          {favorites.length === 0 ? (
            <p className="text-sm text-gray-700">No products found</p>
          ) : (
            favorites.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center text-sm mb-1"
              >
                <span>{item.name}</span>
                <button
                  onClick={() => removeFromFavorites(item.id)}
                  className="text-red-500 hover:text-red-800"
                >
                  <FaTimes />
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {showCart && (
        <div className="absolute top-20 right-4 bg-white rounded-2xl border p-4 shadow-lg w-72 z-50 text-gray-900 ">
          <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold mb-2 text-sky-700">Your Cart</h3>
          <button onClick={()=>setShowCart(false) } className="text-gray-500 hover:text-red-600">
            <FaTimes/>
          </button>
          </div>
          {cart.length === 0 ? (
            <p className="text-sm text-gray-700">Your cart is empty</p>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center text-sm mb-1"
              >
                <span>{item.name}</span>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-800"
                >
                  <FaTimes />
                </button>
              </div>
            ))
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 bg-white">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
          >
            <div className="relative group overflow-hidden rounded-t-xl">
              <img
                src={product.image}
                alt={product.name}
                className="object-cover w-full h-60 transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0  bg-black bg-opacity-90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 rounded-t-xl">
                <button
                  onClick={() => addToCart(product)}
                  className="text-white p-3 bg-emerald-600 rounded-full hover:bg-emerald-700 transition"
                  aria-label="Add to Cart"
                >
                  <FaShoppingCart size={20} />
                </button>
                <button
                  onClick={() => addToFavorites(product)}
                  className="text-white p-3 bg-pink-600 rounded-full hover:bg-pink-700 transition"
                  aria-label="Add to Favorites"
                >
                  <FaHeart size={20} />
                </button>
              </div>
            </div>
            <div className="p-4 text-left">
              <h2 className="text-lg font-Lobster text-gray-900 transition-all duration-300 hover:translate-x-3">
                {product.name}
              </h2>
              <p className="text-green-700 font-bold">${product.price}</p>
              <div className="flex text-yellow-400 text-sm mt-1">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStarHalfAlt />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
};

function Shop() {
  return (
    <CartProvider>
      <ProductsPage />
    </CartProvider>
  );
}

export default Shop;
