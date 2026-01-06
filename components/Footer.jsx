"use client";
import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-green-800 text-white px-6 md:px-16 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 ml-[390px]  md:grid-cols-3 gap-8">

        {/* About */}
        <div>
          <h3 className="text-xl font-bold mb-4">NextVibe Jardin</h3>
          <p className="text-green-100">
            Nous fournissons des services de jardinage professionnels pour votre maison ou entreprise.  
            Votre jardin, notre passion.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-bold mb-4">Contact</h3>
          <p className="flex items-center gap-2">
            <FaPhoneAlt /> +212 6 12 34 56 78
          </p>
          <p className="flex items-center gap-2 mt-2">
            <FaEnvelope /> contact@nextvibe-jardin.ma
          </p>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-xl font-bold mb-4">Suivez-nous</h3>
          <div className="flex gap-4 text-green-100">
            <a href="#" className="hover:text-white transition">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-white transition">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-white transition">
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
