"use client";
import React from "react";
import { useRouter } from "next/navigation";
const JardinierCard = ({ name, city, availability, service, price }) => {
  const router = useRouter();
  return (
    <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-sm hover:shadow-lg transition">
      {/* Name */}
      <h3 className="text-2xl font-bold text-green-800 mb-2">
        {name}
      </h3>

      {/* City */}
      <p className="text-green-700 mb-4">
        📍 {city}
      </p>

      {/* Info */}
      <div className="space-y-2 text-green-700">
        <p>
          ⏰ <span className="font-semibold">Disponibilité :</span> {availability}
        </p>
        <p>
          💼 <span className="font-semibold">Service :</span> {service}
        </p>
        <p>
          💰 <span className="font-semibold">Prix :</span> {price} MAD / heure
        </p>
      </div>

      {/* Button */}
      <button onClick={()=>router.push("/contactUs")} className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
        Réserver
      </button>
    </div>
  );
};

export default JardinierCard;
