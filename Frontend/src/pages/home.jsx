// src/pages/HomePage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="font-sans">
      <div
        className="bg-cover bg-center h-screen flex items-center justify-center text-white"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092')",
        }}
      >
        <div className="bg-black bg-opacity-60 p-10 rounded-lg text-center">
          <h1 className="text-5xl font-extrabold mb-4">Aurora Bites</h1>
          <p className="text-lg mb-6">Discover and taste our good food</p>

          {/* 👇 Link to Product Page */}
          <Link
            to="/products"
            className="bg-green-400 hover:bg-yellow-500 text-black font-semibold py-2 px-6 rounded-full transition-transform transform hover:scale-105"
          >
            products
          </Link>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="p-8 md:p-16 bg-white text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-green-700">
          <div className="bg-green-50 p-6 rounded-lg shadow hover:shadow-lg transition">
            <img src="https://img.icons8.com/ios-filled/50/chef-hat.png" className="mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Top Chefs</h3>
            <p>Our dishes are crafted by award-winning chefs using fresh ingredients.</p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg shadow hover:shadow-lg transition">
            <img src="https://img.icons8.com/ios-filled/50/meal.png" className="mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Delicious Meals</h3>
            <p>Explore a variety of cuisines and delightful meals made to perfection.</p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg shadow hover:shadow-lg transition">
            <img src="https://img.icons8.com/ios-filled/50/customer-support.png" className="mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Excellent Service</h3>
            <p>Friendly and fast service to make every dining experience memorable.</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default HomePage;
