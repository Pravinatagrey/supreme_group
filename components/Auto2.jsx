"use client";
import { useState } from "react";

export default function VehicleShowcase() {
  const videos = {
   passenger: {
      complete: "/resources/Passenger Alpha.bc06b347f5b526ad9a60.mp4",
      front: "/resources/Front.8f5fda304d3095ab6b02.mp4",
      cabin: "/resources/Commercial-Cabin.69adf15a8021267cbe8c.mp4",
      trunk: "/resources/Trunk.54bfaa734c0395172c08.mp4",
      exterior: "/resources/Exterior.a127ebb308e655c7e32c.mp4",
    },
    commercial: {
      complete: "/resources/Commercial Alpha.92c92d40f9116c837d1d.mp4",
      engine: "/resources/Commercial-Engine.d8957f7c027ca396858e.mp4",
      cabin: "/resources/Cabin.3260d3e4f52b3804dae5.mp4",
    },
  };

  const [vehicleType, setVehicleType] = useState("passenger");
  const [selectedSection, setSelectedSection] = useState("complete");

  const sectionLabels = {
    passenger: [
      { key: "complete", label: "Complete Body", icon: "/icons/car-complete.png" },
      { key: "front", label: "Front", icon: "/icons/car-front.png" },
      { key: "cabin", label: "Cabin", icon: "/icons/car-cabin.png" },
      { key: "trunk", label: "Trunk", icon: "/icons/car-trunk.png" },
      { key: "exterior", label: "Exterior", icon: "/icons/car-exterior.png" },
    ],
    commercial: [
      { key: "complete", label: "Complete Body", icon: "/icons/truck-complete.png" },
      { key: "engine", label: "Engine", icon: "/icons/truck-engine.png" },
      { key: "cabin", label: "Cabin", icon: "/icons/truck-cabin.png" },
    ],
  };

  const currentSections = sectionLabels[vehicleType];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl md:text-5xl font-light text-center mb-10">
        Evolving the drive with{" "}
        <span className="font-semibold text-blue-400">360-degree</span> comprehensive solutions
      </h1>

      <div className="flex flex-col md:flex-row w-full max-w-6xl gap-10 items-center justify-between relative">
        {/* LEFT SECTION — vehicle selection */}
        <div className="relative w-full md:w-1/3">
          {/* Vertical line container */}
          <div className="absolute left-0 top-0 h-full w-[2px] bg-gray-700 rounded-md"></div>

          {/* Moving white line */}
          <div
            className={`absolute left-0 w-[2px] bg-white rounded-md transition-all duration-500 ease-in-out`}
            style={{
              top: vehicleType === "passenger" ? "0" : "50%",
              height: "50%",
            }}
          ></div>

          {/* Passenger vehicles */}
          <div
            onClick={() => {
              setVehicleType("passenger");
              setSelectedSection("complete");
            }}
            className={`cursor-pointer pl-6 py-8 border-l-2 ${
              vehicleType === "passenger" ? "border-white" : "border-transparent"
            }`}
          >
            <h2
              className={`text-2xl font-semibold transition-all ${
                vehicleType === "passenger" ? "text-white" : "text-gray-500"
              }`}
            >
              Passenger vehicles
            </h2>
            <p className="text-sm text-gray-400">
              Revving up innovation from interior to exterior.
            </p>
          </div>

          {/* Commercial vehicles */}
          <div
            onClick={() => {
              setVehicleType("commercial");
              setSelectedSection("complete");
            }}
            className={`cursor-pointer pl-6 py-8 border-l-2 ${
              vehicleType === "commercial" ? "border-white" : "border-transparent"
            }`}
          >
            <h2
              className={`text-2xl font-semibold transition-all ${
                vehicleType === "commercial" ? "text-white" : "text-gray-500"
              }`}
            >
              Commercial vehicles
            </h2>
            <p className="text-sm text-gray-400">
              Advancing engineering for heavy-duty vehicles.
            </p>
          </div>
        </div>

        {/* RIGHT SECTION — video and icons */}
        <div className="flex flex-col items-center justify-center w-full md:w-2/3">
          <video
            key={`${vehicleType}-${selectedSection}`}
            src={videos[vehicleType][selectedSection]}
            controls
            autoPlay
            loop
            muted
            className="rounded-2xl w-full h-[400px] object-cover shadow-lg transition-all duration-500"
          />

          {/* ICONS below video */}
          <div className="flex justify-center gap-6 mt-6 flex-wrap">
            {currentSections.map((sec) => (
              <div
                key={sec.key}
                onClick={() => setSelectedSection(sec.key)}
                className={`flex flex-col items-center cursor-pointer transition-transform ${
                  selectedSection === sec.key ? "scale-110 text-blue-400" : "text-gray-400"
                }`}
              >
                <img
                  src={sec.icon}
                  alt={sec.label}
                  className="w-12 h-12 opacity-80 hover:opacity-100"
                />
                <span className="text-sm mt-1">{sec.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
