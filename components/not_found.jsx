"use client";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-b from-[#f8fbff] to-[#e6f2fa] text-center px-6">
      <h1 className="text-[10rem] font-bold text-[#0066cc] leading-none">404</h1>
      <p className="text-lg text-gray-700 mt-4 mb-8">
        The page you have requested doesn’t exist.
      </p>

      <div className="flex gap-4">
        <Link
          href="/"
          className="bg-[#40c4ff] text-black font-semibold px-8 py-3 rounded-full hover:bg-[#0099e6] transition duration-300"
        >
          Go to Homepage
        </Link>

        <Link
          href="/contact"
          className="bg-transparent border border-[#40c4ff] text-[#0066cc] font-semibold px-8 py-3 rounded-full hover:bg-[#40c4ff] hover:text-black transition duration-300"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
