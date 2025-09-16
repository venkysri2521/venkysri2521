// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Map";
import Destinations from "./destination";
import HotelPage from "./hotel";
import Directions from "./Direction";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="bg-blue-600 text-white shadow-md">
          <nav className="container mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold">Travenor</h1>
            <ul className="flex space-x-6">
              <li>
                <Link to="/" className="hover:text-yellow-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/destinations"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Destinations
                </Link>
              </li>
              <li>
                <Link
                  to="/hotels"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Hotels
                </Link>
              </li>
              <li>
                <Link
                  to="/directions"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Directions
                </Link>
              </li>
            </ul>
          </nav>
        </header>

        {/* Page Content */}
        <main className="flex-grow bg-gray-50">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/hotels" element={<HotelPage />} />
            <Route path="/directions" element={<Directions />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-gray-200 text-center py-4 text-sm">
          © {new Date().getFullYear()} Travenor. All rights reserved.
        </footer>
      </div>
    </Router>
  );
}
