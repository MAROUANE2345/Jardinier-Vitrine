"use client";
import React from "react";
import { useRouter } from "next/navigation"; // App Router navigation

import {
  FaLeaf,
  FaUsers,
  FaTools,
  FaCity,
  FaArrowRight,
} from "react-icons/fa";
import { GiPlantRoots } from "react-icons/gi";
 

const HomePage = () => {
  const router = useRouter();
  return (
    <main className="bg-green-50 overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative px-6 md:px-16 py-28">
        {/* Decorative blobs */}
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-green-300 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-green-200 rounded-full blur-3xl opacity-40"></div>

        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-green-800 mb-8">
            Prenez soin de votre jardin <br />
            <span className="text-green-600">sans effort</span>
          </h1>

          <p className="text-green-700 text-xl max-w-3xl mx-auto mb-10">
            NextVibe Jardin connecte des jardiniers professionnels avec des
            particuliers et entreprises pour un service rapide, fiable et de
            qualité.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
              onClick={()=>router.push("/service")}
              className="bg-green-600 text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition inline-flex items-center justify-center gap-3"
            >
              Découvrir les services <FaArrowRight />
            </a>
            <a
              onClick={()=>router.push("/contactUs")}
              className="border-2 border-green-600 text-green-700 px-10 py-4 rounded-lg font-bold text-lg hover:bg-green-100 transition"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 md:px-16 py-20 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center">
            <FaUsers className="text-5xl text-green-600 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-green-800 mb-4">
              Jardiniers certifiés
            </h3>
            <p className="text-green-700">
              Nous sélectionnons des professionnels qualifiés et expérimentés.
            </p>
          </div>

          <div className="text-center">
            <FaTools className="text-5xl text-green-600 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-green-800 mb-4">
              Services complets
            </h3>
            <p className="text-green-700">
              Entretien, tonte, taille, nettoyage et aménagement paysager.
            </p>
          </div>

          <div className="text-center">
            <FaCity className="text-5xl text-green-600 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-green-800 mb-4">
              Plusieurs villes
            </h3>
            <p className="text-green-700">
              Des jardiniers disponibles dans les grandes villes du Maroc.
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-6 md:px-16 py-20 bg-green-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <GiPlantRoots className="text-6xl text-green-700 mx-auto mb-4" />
            <h4 className="text-4xl font-extrabold text-green-800">+500</h4>
            <p className="text-green-700">Jardins entretenus</p>
          </div>

          <div>
            <FaLeaf className="text-6xl text-green-700 mx-auto mb-4" />
            <h4 className="text-4xl font-extrabold text-green-800">+120</h4>
            <p className="text-green-700">Jardiniers actifs</p>
          </div>

          <div>
            <FaUsers className="text-6xl text-green-700 mx-auto mb-4" />
            <h4 className="text-4xl font-extrabold text-green-800">98%</h4>
            <p className="text-green-700">Clients satisfaits</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-16 py-24 bg-green-600 text-white text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Prêt à transformer votre jardin ?
        </h2>
        <p className="text-lg max-w-2xl mx-auto mb-10">
          Réservez dès maintenant un jardinier qualifié et profitez d’un espace
          vert impeccable toute l’année.
        </p>
        <a
          onClick={()=>router.push("/service")}
          className="bg-white text-green-700 px-12 py-4 rounded-lg font-bold text-lg hover:bg-green-100 transition inline-flex items-center gap-3"
        >
          Voir les jardiniers <FaArrowRight />
        </a>
      </section>

    </main>
  );
};

export default HomePage;
