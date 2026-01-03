import React from 'react';
const Card = ({ title, description, image, buttonText }) => {
  return (
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition">
      <img
        className="w-full h-48 object-cover"
        src={image}
        alt={title}
      />

      <div className="p-5">
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <p className="text-gray-600 mb-4">{description}</p>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default Card;
