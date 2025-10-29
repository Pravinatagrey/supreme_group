"use client";

import React from "react";
export default function DashboardSection() {
  return (
    <section className="relative w-full h-[90vh] overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        {/* Replace /videos/hero.mp4 with your actual file path */}
        <source src="/resources/automotive224e7418884105595114.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>


      {/* Overlay (to darken video) */}

      {/* Text Content */}
      <div className="relative z-10 text-center text-white px-4">
        <p className="text-sm md:text-base mb-2 tracking-wide">
          Driven by performance
        </p>
        <h1 className="text-3xl md:text-5xl font-semibold leading-snug">
          Soft trims and{" "}
          <span className="text-sky-400">NVH solutions</span>
          <br /> for seamless rides
        </h1>
      </div>
    </section>
  );
}
