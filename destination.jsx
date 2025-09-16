import React from "react";

const destinations = [
  {
    state: "Kerala",
    places: [
      {
        name: "Alleppey Backwaters",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/3/3f/Houseboat_in_kerala_backwaters.jpg",
        description:
          "Famous for its serene backwaters, houseboats, and lush coconut lagoons. A must-visit for nature lovers and honeymooners.",
        location: "Alleppey, Kerala",
      },
      {
        name: "Munnar",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/7/7e/Munnar_hillstation_kerala.jpg",
        description:
          "A picturesque hill station known for tea plantations, misty valleys, and breathtaking landscapes.",
        location: "Idukki District, Kerala",
      },
      {
        name: "Kochi (Cochin)",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/d/d1/Chinese_fishing_nets_Cochin.jpg",
        description:
          "A vibrant port city blending modernity and heritage. Famous for Chinese fishing nets, Fort Kochi, and spice markets.",
        location: "Ernakulam, Kerala",
      },
      {
        name: "Thekkady (Periyar Wildlife Sanctuary)",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/1/19/Thekkady_Periyar.jpg",
        description:
          "Home to elephants, tigers, and scenic boat rides on Periyar Lake. A paradise for wildlife enthusiasts.",
        location: "Idukki District, Kerala",
      },
    ],
  },
  {
    state: "Tamil Nadu",
    places: [
      {
        name: "Meenakshi Amman Temple",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/4/49/Meenakshi_Amman_temple_tower.jpg",
        description:
          "One of the largest temple complexes in India, known for its towering gopurams and intricate sculptures.",
        location: "Madurai, Tamil Nadu",
      },
      {
        name: "Ooty (Udhagamandalam)",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/f/f0/Ooty_Tea_Gardens.jpg",
        description:
          "A famous hill station with lush tea gardens, botanical gardens, and the Nilgiri Mountain Railway.",
        location: "Nilgiris District, Tamil Nadu",
      },
      {
        name: "Marina Beach",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/e/e8/Marina_Beach_Chennai.jpg",
        description:
          "The world’s second-longest urban beach, offering stunning sunrise views and a lively promenade.",
        location: "Chennai, Tamil Nadu",
      },
      {
        name: "Kanyakumari",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/6/64/Kanyakumari_sunset.jpg",
        description:
          "Located at the southern tip of India, known for its sunrise, sunset over three seas, and the Vivekananda Rock Memorial.",
        location: "Kanyakumari, Tamil Nadu",
      },
    ],
  },
];

export default function Destinations() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
        🌍 Popular Destinations in Kerala & Tamil Nadu
      </h1>

      {destinations.map((region) => (
        <div key={region.state} className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-5">
            {region.state}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {region.places.map((place) => (
              <div
                key={place.name}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {place.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {place.description}
                  </p>
                  <p className="text-sm text-gray-500">📍 {place.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
