"use client";
import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-green-800 text-white px-6 md:px-16 py-12">
      {/* 3 columns centered horizontally, stacks on mobile */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-center md:items-start gap-16">

        {/* About */}
        <div className="text-center md:text-left max-w-xs">
          <h3 className="text-xl font-bold mb-4">NextVibe Jardin</h3>
          <p className="text-green-100">
            Nous fournissons des services de jardinage professionnels pour votre maison ou entreprise.  
            Votre jardin, notre passion.
          </p>
        </div>

        {/* Contact */}
        <div className="text-center md:text-left max-w-xs">
          <h3 className="text-xl font-bold mb-4">Contact</h3>
          <p className="flex items-center justify-center md:justify-start gap-2">
            <FaPhoneAlt /> +212 6 12 34 56 78
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2 mt-2">
            <FaEnvelope /> contact@nextvibe-jardin.ma
          </p>
        </div>

        {/* Social */}
        <div className="text-center md:text-left max-w-xs">
          <h3 className="text-xl font-bold mb-4">Suivez-nous</h3>
          <div className="flex justify-center md:justify-start gap-4 text-green-100">
            <a href="#" className="hover:text-white transition transform hover:scale-110">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-white transition transform hover:scale-110">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-white transition transform hover:scale-110">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 border-t border-green-700 pt-6 text-center text-green-200 text-sm">
        &copy; {new Date().getFullYear()} NextVibe Jardin. Tous droits réservés.
      </div>
    </footer>
  );
};

export default Footer;
