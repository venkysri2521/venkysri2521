// HotelPage.js

import React from "react";

const hotels = [
  {
    name: "Taj Fisherman’s Cove Resort & Spa",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/5e/Fisherman%27s_Cove_Resort.jpg",
    description:
      "Located on a private beach, just about 20 km from Chennai city center. Luxury resort with spa, lagoon views, swimming pool and excellent dining.",
    location: "Chennai, Tamil Nadu",
    price: "₹8,000 – ₹12,000 / night",
  },
  {
    name: "The Leela Kovalam Beach",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/1/11/The_Leela_Kovalam.jpg",
    description:
      "A premium seaside resort perched on a cliff, offering panoramic views of the Arabian Sea, private beach access, and gourmet cuisine.",
    location: "Kovalam, Kerala",
    price: "₹10,000 – ₹15,000 / night",
  },
  {
    name: "Grand Hyatt Kochi Bolgatty",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/95/Grand_Hyatt_Kochi.jpg",
    description:
      "Large waterfront luxury hotel on Bolgatty Island with infinity pool overlooking backwaters, multiple dining options and modern amenities.",
    location: "Kochi, Kerala",
    price: "₹9,000 – ₹14,000 / night",
  },
  {
    name: "Hotel Pandian",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/2/28/Hotel_Pandian_Chennai.jpg",
    description:
      "Affordable mid-range hotel in Central Chennai, convenient for shopping and travel. Clean rooms and basic amenities.",
    location: "Chennai, Tamil Nadu",
    price: "₹2,000 – ₹3,500 / night",
  },
  {
    name: "Fort Heritage Hotel",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/8/8d/Fort_Heritage_Hotel.jpg",
    description:
      "Heritage hotel in Fort Kochi with colonial charm. Close to Chinese fishing nets, cafes and local market walking distance.",
    location: "Fort Kochi, Kerala",
    price: "₹3,500 – ₹5,500 / night",
  },
];

export default function HotelPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
        Hotels & Lodges
      </h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hotels.map((hotel) => (
          <div
            key={hotel.name}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={hotel.image}
              alt={hotel.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {hotel.name}
              </h3>
              <p className="text-gray-600 text-sm mb-3">{hotel.description}</p>
              <p className="text-sm text-gray-500 mb-1">📍 {hotel.location}</p>
              <p className="text-lg font-semibold text-blue-600">{hotel.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
