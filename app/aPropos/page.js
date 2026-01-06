"use client";
import React from "react";
import { useRouter } from "next/navigation";

const AboutPage = () => {
    const router = useRouter();
  return (
    <main className="min-h-screen bg-green-50 px-6 md:px-16 py-16">
      <div className="max-w-7xl mx-auto mt-[35px]">
        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-bold text-green-800 text-center mb-10">
          À propos de nous
        </h1>

        {/* Intro */}
        <p className="text-center text-green-700 max-w-5xl mx-auto mb-16 text-xl leading-relaxed">
          Chez <span className="font-semibold">NextVibe Jardin</span>, nous
          croyons qu’un jardin bien entretenu améliore la qualité de vie.
          Notre mission est de connecter des jardiniers professionnels avec
          des clients qui souhaitent un espace vert propre, sain et agréable.
        </p>

        {/* Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Mission */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-green-800 mb-4">
              Notre mission
            </h2>
            <p className="text-green-700 text-lg leading-relaxed">
              Offrir des services de jardinage fiables, rapides et de qualité,
              adaptés aux besoins de chaque client, que ce soit pour un jardin
              privé ou un espace professionnel.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-green-800 mb-4">
              Notre vision
            </h2>
            <p className="text-green-700 text-lg leading-relaxed">
              Devenir la référence du jardinage à domicile en proposant une
              plateforme simple, moderne et accessible à tous.
            </p>
          </div>

          {/* Values */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-green-800 mb-4">
              Nos valeurs
            </h2>
            <ul className="text-green-700 text-lg space-y-3">
              <li>🌱 Respect de la nature</li>
              <li>🤝 Confiance et transparence</li>
              <li>⚡ Rapidité et efficacité</li>
              <li>⭐ Qualité du service</li>
            </ul>
          </div>
        </div>

        {/* Call to action */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-semibold text-green-800 mb-6">
            Besoin d’un jardinier ?
          </h3>
          <p className="text-green-700 text-lg mb-8">
            Découvrez nos services et trouvez le jardinier idéal pour votre
            espace vert.
          </p>
          <a
           onClick={()=>router.push('/service')}
            className="inline-block bg-green-600 text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition"
          >
            Voir nos services
          </a>
        </div>
      </div>
    </main>
  );
};

export default AboutPage;
