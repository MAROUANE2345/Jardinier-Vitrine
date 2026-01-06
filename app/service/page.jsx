import React from "react";
import JardinierCard from "./Card";

const jardiniers = [
  {
    name: "Ahmed Benali",
    city: "Casablanca",
    availability: "6h / jour",
    service: "Entretien de jardin",
    price: 150,
  },
  {
    name: "Youssef El Amrani",
    city: "Rabat",
    availability: "5h / jour",
    service: "Tonte de pelouse",
    price: 120,
  },
  {
    name: "Khalid Mansouri",
    city: "Marrakech",
    availability: "7h / jour",
    service: "Aménagement paysager",
    price: 200,
  },
  {
    name: "Omar Fassi",
    city: "Tanger",
    availability: "4h / jour",
    service: "Taille de haies",
    price: 110,
  },
  {
    name: "Hamza Naciri",
    city: "Agadir",
    availability: "6h / jour",
    service: "Arrosage & entretien",
    price: 130,
  },
  {
    name: "Rachid Ait Ali",
    city: "Fès",
    availability: "8h / jour",
    service: "Nettoyage de jardin",
    price: 140,
  },
];

const ServicesPage = () => {
  return (
    <main className="relative min-h-screen bg-green-50 overflow-hidden">
      
      {/* Decorative blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-green-300 rounded-full blur-3xl opacity-30"></div>

      <div className="relative px-6 md:px-16 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-green-800 mb-6">
            Nos services
          </h1>
          <p className="text-green-700 max-w-3xl mx-auto text-lg md:text-xl">
            Découvrez nos jardiniers professionnels disponibles dans plusieurs
            villes. Choisissez le service qui correspond à vos besoins et
            profitez d’un jardin parfaitement entretenu.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {jardiniers.map((jardinier, index) => (
            <JardinierCard
              key={index}
              name={jardinier.name}
              city={jardinier.city}
              availability={jardinier.availability}
              service={jardinier.service}
              price={jardinier.price}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default ServicesPage;
