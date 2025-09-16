// src/pages/Home.jsx
import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default icon
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
let DefaultIcon = L.icon({
  iconUrl,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Fly to location when clicked
function FlyToLocation({ coords }) {
  const map = useMap();
  useEffect(() => {
    if (coords) {
      map.flyTo(coords, 14, { duration: 1.5 });
    }
  }, [coords, map]);
  return null;
}

// Click map to fetch nearby places
function LocationClicker({ onSelect }) {
  useMapEvents({
    click(e) {
      onSelect([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

// Floating search bar
function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query
        )}`
      );
      const data = await res.json();
      if (data && data.length > 0) {
        const { lat, lon } = data[0];
        onSearch([parseFloat(lat), parseFloat(lon)]);
      } else {
        alert("❌ Location not found. Try another search.");
      }
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded-full flex items-center px-4 py-2 w-80 z-[1000]"
    >
      <input
        type="text"
        placeholder="Search for a place..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-grow outline-none px-2 text-gray-700"
      />
      <button
        type="submit"
        className="text-blue-600 font-semibold hover:underline"
      >
        Search
      </button>
    </form>
  );
}

export default function Home() {
  const [userLocation, setUserLocation] = useState(null);
  const [places, setPlaces] = useState([]);
  const [mechanics, setMechanics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCoords, setSelectedCoords] = useState(null);

  // Get user location
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setUserLocation([pos.coords.latitude, pos.coords.longitude]);
      });
    }
  }, []);

  // Fetch Wikipedia summary
  const fetchWikiData = async (title) => {
    try {
      const res = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
          title
        )}`
      );
      if (!res.ok) return null;
      const data = await res.json();
      return {
        description: data.extract || "",
        image: data.thumbnail?.source || null,
        url: data.content_urls?.desktop?.page || null,
      };
    } catch {
      return null;
    }
  };

  // Fetch tourist spots + hotels + restaurants
  const fetchPlaces = async (lat, lon) => {
    setLoading(true);
    setPlaces([]);
    setSelectedCoords([lat, lon]);

    const query = `
      [out:json][timeout:25];
      (
        node["tourism"="attraction"](around:2000,${lat},${lon});
        node["tourism"="museum"](around:2000,${lat},${lon});
        node["tourism"="viewpoint"](around:2000,${lat},${lon});
        node["historic"](around:2000,${lat},${lon});
        node["tourism"="hotel"](around:1500,${lat},${lon});
        node["amenity"="restaurant"](around:1500,${lat},${lon});
      );
      out body;
    `;
    const url =
      "https://overpass-api.de/api/interpreter?data=" +
      encodeURIComponent(query);

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch Overpass");

      const data = await res.json();

      const formatted = await Promise.all(
        data.elements.map(async (el) => {
          const place = {
            id: el.id,
            name:
              el.tags.name ||
              (el.tags.tourism === "hotel"
                ? "Hotel (OSM)"
                : el.tags.tourism === "attraction"
                ? "Tourist Attraction (OSM)"
                : el.tags.tourism === "museum"
                ? "Museum (OSM)"
                : el.tags.tourism === "viewpoint"
                ? "Viewpoint (OSM)"
                : el.tags.amenity === "restaurant"
                ? "Restaurant (OSM)"
                : el.tags.historic
                ? "Historic Site (OSM)"
                : "Tourist Spot (OSM)"),
            type:
              el.tags.tourism || el.tags.amenity || el.tags.historic || "Place",
            lat: el.lat,
            lon: el.lon,
            description: "",
            image: null,
            url: null,
          };

          if (el.tags.wikipedia) {
            const wikiTitle = el.tags.wikipedia.split(":")[1];
            const wikiData = await fetchWikiData(wikiTitle);
            if (wikiData) {
              place.description = wikiData.description;
              place.image = wikiData.image;
              place.url = wikiData.url;
            }
          }

          return place;
        })
      );

      setPlaces(formatted);

      // Also fetch mechanic shops
      fetchMechanics(lat, lon);
    } catch (err) {
      console.error("Error fetching places:", err);
      setPlaces([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch nearby mechanics
  const fetchMechanics = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://overpass-api.de/api/interpreter?data=[out:json];node[shop=car_repair](around:5000,${lat},${lon});out;`
      );
      const data = await res.json();
      if (data.elements) {
        setMechanics(
          data.elements.map((el) => ({
            id: el.id,
            name: el.tags?.name || "Unnamed Mechanic Shop",
            lat: el.lat,
            lon: el.lon,
            phone: el.tags?.phone || el.tags?.contact_phone || null,
            desc:
              el.tags?.description ||
              "Trusted mechanic shop nearby for sudden breakdowns.",
          }))
        );
      }
    } catch (err) {
      console.error("Error fetching mechanics:", err);
      setMechanics([]);
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-1/3 max-w-sm bg-white shadow-lg p-5 overflow-y-auto">
        <h2 className="text-xl font-bold text-blue-600 mb-4">
          Nearby Tourist Spots 🌍
        </h2>

        {loading && <p className="text-gray-500">🔄 Searching places...</p>}
        {!loading && places.length === 0 && mechanics.length === 0 && (
          <p className="text-gray-500">
            👆 Click on the map or search to explore nearby places.
          </p>
        )}

        {/* Tourist Spots */}
        <ul className="space-y-4 mb-6">
          {places.map((place) => (
            <li
              key={place.id}
              className="p-4 rounded-xl border hover:bg-blue-50 transition cursor-pointer"
              onClick={() => setSelectedCoords([place.lat, place.lon])}
            >
              <h3 className="font-semibold text-gray-800">{place.name}</h3>
              <p className="text-sm text-gray-600 mb-1">Type: {place.type}</p>

              {place.image && (
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-32 object-cover rounded-lg mb-2"
                />
              )}

              {place.description && (
                <p className="text-sm text-gray-700 line-clamp-3">
                  {place.description}
                </p>
              )}

              {place.url && (
                <a
                  href={place.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 text-sm underline"
                >
                  More Info ↗
                </a>
              )}

              <p className="text-xs text-gray-500 mt-2">
                📍 {place.lat.toFixed(4)}, {place.lon.toFixed(4)}
              </p>
            </li>
          ))}
        </ul>

        {/* Mechanic Shops */}
        {mechanics.length > 0 && (
          <>
            <h2 className="text-xl font-bold text-red-600 mb-4">
              🚘 Nearby Mechanic Shops
            </h2>
            <ul className="space-y-4">
              {mechanics.map((shop) => (
                <li
                  key={shop.id}
                  className="p-4 bg-gray-50 rounded-lg border shadow-sm hover:shadow-md transition cursor-pointer"
                  onClick={() => setSelectedCoords([shop.lat, shop.lon])}
                >
                  <h3 className="font-semibold text-gray-800">{shop.name}</h3>
                  <p className="text-sm text-gray-600">{shop.desc}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    📍 {shop.lat.toFixed(4)}, {shop.lon.toFixed(4)}
                  </p>
                  {shop.phone && (
                    <a
                      href={`tel:${shop.phone}`}
                      className="mt-2 inline-block text-blue-600 text-sm underline"
                    >
                      📞 Call Now
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>

      {/* Map */}
      <main className="flex-grow relative">
        {/* Floating Search Bar */}
        <SearchBar onSearch={(coords) => fetchPlaces(coords[0], coords[1])} />

        <MapContainer
          center={userLocation || [13.0827, 80.2707]}
          zoom={13}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {userLocation && (
            <Marker position={userLocation}>
              <Popup>You are here 📍</Popup>
            </Marker>
          )}

          {places.map((place) => (
            <Marker
              key={place.id}
              position={[place.lat, place.lon]}
              icon={L.icon({
                iconUrl:
                  "https://cdn-icons-png.flaticon.com/512/854/854878.png",
                iconSize: [26, 26],
              })}
            >
              <Popup>
                <b>{place.name}</b>
                <br />
                {place.type}
              </Popup>
            </Marker>
          ))}

          {mechanics.map((shop) => (
            <Marker
              key={shop.id}
              position={[shop.lat, shop.lon]}
              icon={L.icon({
                iconUrl:
                  "https://cdn-icons-png.flaticon.com/512/3102/3102397.png", // wrench icon
                iconSize: [28, 28],
              })}
            >
              <Popup>
                <b>{shop.name}</b> <br />
                {shop.desc}
              </Popup>
            </Marker>
          ))}

          <LocationClicker
            onSelect={(coords) => fetchPlaces(coords[0], coords[1])}
          />

          {selectedCoords && <FlyToLocation coords={selectedCoords} />}
        </MapContainer>
      </main>
    </div>
  );
}
