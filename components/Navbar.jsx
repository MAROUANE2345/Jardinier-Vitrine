"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { FaHome, FaServicestack, FaEnvelope, FaInfoCircle } from "react-icons/fa";

const Navbar = () => {
  const router = useRouter();

  return (
    <nav className="fixed top-0 left-0 w-full bg-green-600 text-white px-6 md:px-16 py-4 shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div
          className="text-2xl font-bold cursor-pointer"
          onClick={() => router.push("/")}
        >
          NextVibe Jardin
        </div>

        {/* Links */}
        <ul className="flex gap-6 text-lg">
          <li
            className="flex items-center gap-1 cursor-pointer hover:text-green-300 transition"
            onClick={() => router.push("/")}
          >
            <FaHome /> Home
          </li>

          <li
            className="flex items-center gap-1 cursor-pointer hover:text-green-300 transition"
            onClick={() => router.push("/service")}
          >
            <FaServicestack /> Services
          </li>

          <li
            className="flex items-center gap-1 cursor-pointer hover:text-green-300 transition"
            onClick={() => router.push("/contactUs")}
          >
            <FaEnvelope /> Contact
          </li>

          <li
            className="flex items-center gap-1 cursor-pointer hover:text-green-300 transition"
            onClick={() => router.push("/aPropos")}
          >
            <FaInfoCircle /> À propos
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
