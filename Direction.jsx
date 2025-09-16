// src/pages/Direction.jsx
import React, { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default marker icons
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
let DefaultIcon = L.icon({ iconUrl, shadowUrl: iconShadow });
L.Marker.prototype.options.icon = DefaultIcon;

const Direction = () => {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [routeCoords, setRouteCoords] = useState([]);
  const [startCoords, setStartCoords] = useState(null);
  const [endCoords, setEndCoords] = useState(null);
  const [steps, setSteps] = useState([]);
  const [speechInstance, setSpeechInstance] = useState(null);
  const [mode, setMode] = useState("driving"); // 🚗 default mode
  const [routeInfo, setRouteInfo] = useState(null); // distance & duration
  const [busList, setBusList] = useState([]); // available buses

  // Helper to format duration in bus mode
  const formatDuration = (minutes) => {
    const days = Math.floor(minutes / (60 * 24));
    const hours = Math.floor((minutes % (60 * 24)) / 60);
    const mins = minutes % 60;
    let result = "";
    if (days > 0) result += `${days}d `;
    if (hours > 0) result += `${hours}h `;
    if (mins > 0) result += `${mins}m`;
    return result.trim();
  };

  // Convert place -> coordinates
  const geocode = async (place) => {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${place}`
    );
    const data = await response.json();
    if (data.length > 0) {
      return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
    }
    return null;
  };

  // Mock bus data (for demonstration)
  const fetchAvailableBuses = (srcCoords, destCoords) => {
    return [
      { number: "KSRTC 45A", name: "City Express" },
      { number: "KSRTC 12B", name: "Local Shuttle" },
      { number: "Private 101", name: "Rapid Bus" },
    ];
  };

  // Get route from OSRM
  const fetchRoute = async (srcCoords, destCoords) => {
    const response = await fetch(
      `https://router.project-osrm.org/route/v1/${
        mode === "bus" ? "driving" : mode
      }/${srcCoords[1]},${srcCoords[0]};${destCoords[1]},${destCoords[0]}?overview=full&geometries=geojson&steps=true`
    );
    const data = await response.json();

    if (data.routes.length > 0) {
      const coords = data.routes[0].geometry.coordinates.map((c) => [
        c[1],
        c[0],
      ]);
      setRouteCoords(coords);

      const stepList = data.routes[0].legs[0].steps.map((s, i) => {
        let text = s.maneuver?.instruction || s.name || "Proceed to next step";
        return `${i + 1}. ${text}`;
      });
      setSteps(stepList);

      const distanceKm = (data.routes[0].legs[0].distance / 1000).toFixed(1);
      const durationMin = Math.ceil(data.routes[0].legs[0].duration / 60);
      const formattedDuration =
        mode === "bus" ? formatDuration(durationMin) : `${durationMin} mins`;
      setRouteInfo({ distanceKm, duration: formattedDuration });

      if (mode === "bus") {
        setBusList(fetchAvailableBuses(srcCoords, destCoords));
      } else {
        setBusList([]);
      }

      // 🔊 Speak the steps
      const speech = new SpeechSynthesisUtterance(
        `Starting ${mode} navigation. ${stepList.join(". Next, ")}`
      );
      speech.lang = "en-US";
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(speech);
      setSpeechInstance(speech);
    }
  };

  // Handle navigation
  const handleNavigate = async () => {
    if (source && destination) {
      const srcCoords = await geocode(source);
      const destCoords = await geocode(destination);
      if (srcCoords && destCoords) {
        setStartCoords(srcCoords);
        setEndCoords(destCoords);
        fetchRoute(srcCoords, destCoords);
      } else {
        alert("Could not find one of the locations.");
      }
    }
  };

  const handleStopVoice = () => {
    window.speechSynthesis.cancel();
    setSpeechInstance(null);
  };

  const handleUseMyLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const coords = [pos.coords.latitude, pos.coords.longitude];
          setStartCoords(coords);
          setSource("My Current Location");

          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${coords[0]}&lon=${coords[1]}&format=json`
            );
            const data = await res.json();
            if (data.display_name) {
              setSource(data.display_name);
            }
          } catch {}
        },
        () => alert("Unable to fetch location. Please allow GPS access.")
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  const MapAutoCenter = () => {
    const map = useMap();
    if (routeCoords.length > 0) {
      map.fitBounds(routeCoords);
    }
    return null;
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-1/3 bg-white shadow-lg p-6 overflow-y-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">🚌 Directions</h2>

        <div className="mb-4">
          <input
            type="text"
            placeholder="Enter Source Location"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="p-3 border rounded-lg shadow w-full mb-2"
          />
          <button
            onClick={handleUseMyLocation}
            className="w-full bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700"
          >
            Use My Location
          </button>
        </div>

        <input
          type="text"
          placeholder="Enter Destination Location"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="p-3 border rounded-lg shadow w-full mb-4"
        />

        {/* Mode Selector */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setMode("driving")}
            className={`flex-1 px-4 py-2 rounded-lg shadow ${
              mode === "driving"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            🚗 Driving
          </button>
          <button
            onClick={() => setMode("foot")}
            className={`flex-1 px-4 py-2 rounded-lg shadow ${
              mode === "foot"
                ? "bg-purple-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            🚶 Walking
          </button>
          <button
            onClick={() => setMode("bike")}
            className={`flex-1 px-4 py-2 rounded-lg shadow ${
              mode === "bike"
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            🚴 Biking
          </button>
          <button
            onClick={() => setMode("bus")}
            className={`flex-1 px-4 py-2 rounded-lg shadow ${
              mode === "bus"
                ? "bg-yellow-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            🚌 Bus
          </button>
        </div>

        <div className="flex gap-4 mb-4">
          <button
            onClick={handleNavigate}
            className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700"
          >
            Navigate
          </button>
          <button
            onClick={handleStopVoice}
            className="flex-1 bg-red-500 text-white px-6 py-3 rounded-lg shadow hover:bg-red-600"
          >
            Stop Voice
          </button>
        </div>

        {/* Route Info */}
        {routeInfo && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg shadow border border-gray-200">
            <p>Distance: {routeInfo.distanceKm} km</p>
            <p>Estimated Time: {routeInfo.duration}</p>
          </div>
        )}

        {/* Available Buses */}
        {busList.length > 0 && (
          <div className="mb-4">
            <h3 className="font-semibold text-gray-700 mb-2">Available Buses:</h3>
            <ul className="space-y-2">
              {busList.map((bus, idx) => (
                <li
                  key={idx}
                  className="p-2 bg-gray-50 rounded-lg border border-gray-200 shadow-sm"
                >
                  {bus.number} - {bus.name}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Step-by-Step Directions */}
        {steps.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Step-by-Step Directions:
            </h3>
            <ul className="space-y-2 text-gray-600">
              {steps.map((step, index) => (
                <li
                  key={index}
                  className="p-2 bg-gray-50 rounded-lg border border-gray-200 shadow-sm"
                >
                  {step}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Map */}
      <div className="flex-1">
        <MapContainer
          center={[10.8505, 76.2711]}
          zoom={7}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {startCoords && <Marker position={startCoords}></Marker>}
          {endCoords && <Marker position={endCoords}></Marker>}
          {routeCoords.length > 0 && (
            <>
              <Polyline
                positions={routeCoords}
                color={
                  mode === "bike"
                    ? "green"
                    : mode === "bus"
                      ? "orange"
                      : "blue"
                }
              />
              <MapAutoCenter />
            </>
          )}
        </MapContainer>
      </div>
    </div>
  );
};

export default Direction;
