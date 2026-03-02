// src/Card.js
import React from "react";

const Card = ({ image, title, description }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300  w-80 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
        <p className="text-gray-600 text-sm mb-4">
          Explanation: {description}
        </p>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Card;
