"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FaHome, FaServicestack, FaEnvelope, FaInfoCircle, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { icon: <FaHome />, label: "Home", path: "/" },
    { icon: <FaServicestack />, label: "Services", path: "/service" },
    { icon: <FaEnvelope />, label: "Contact", path: "/contactUs" },
    { icon: <FaInfoCircle />, label: "À propos", path: "/aPropos" },
  ];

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

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-6 text-lg">
          {links.map((link, idx) => (
            <li
              key={idx}
              className="flex items-center gap-1 cursor-pointer hover:text-green-300 transition whitespace-nowrap"
              onClick={() => router.push(link.path)}
            >
              {link.icon} {link.label}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden cursor-pointer text-2xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col gap-4 mt-4 bg-green-600 px-4 py-4 rounded shadow-md">
          {links.map((link, idx) => (
            <li
              key={idx}
              className="flex items-center gap-2 cursor-pointer hover:text-green-300 transition whitespace-nowrap"
              onClick={() => {
                router.push(link.path);
                setIsOpen(false);
              }}
            >
              {link.icon} {link.label}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
