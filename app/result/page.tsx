"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ResultPage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    const storedAnswers = localStorage.getItem("questionnaire_answers");
    if (storedAnswers) {
      setAnswers(JSON.parse(storedAnswers));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white px-4 py-12">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-5xl mb-4">🎉</div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ton profil est prêt !
          </h1>
          <p className="text-xl text-gray-600">
            Voici un aperçu de ce que nous avons découvert sur toi
          </p>
        </div>

        {/* Results preview */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            📊 Ton Profil
          </h2>

          <div className="space-y-6">
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="font-semibold text-lg mb-2">Situation actuelle</h3>
              <p className="text-gray-700">{answers["1"] || "Non renseigné"}</p>
            </div>

            <div className="border-l-4 border-green-600 pl-4">
              <h3 className="font-semibold text-lg mb-2">Motivation principale</h3>
              <p className="text-gray-700">{answers["2"] || "Non renseigné"}</p>
            </div>

            <div className="border-l-4 border-orange-600 pl-4">
              <h3 className="font-semibold text-lg mb-2">Principal défi</h3>
              <p className="text-gray-700">{answers["3"] || "Non renseigné"}</p>
            </div>

            <div className="border-l-4 border-purple-600 pl-4">
              <h3 className="font-semibold text-lg mb-2">Vision à 5 ans</h3>
              <p className="text-gray-700">{answers["4"] || "Non renseigné"}</p>
            </div>

            <div className="border-l-4 border-pink-600 pl-4">
              <h3 className="font-semibold text-lg mb-2">Besoin d'accompagnement</h3>
              <p className="text-gray-700">{answers["5"] || "Non renseigné"}</p>
            </div>
          </div>
        </div>

        {/* Teaser for premium content */}
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg shadow-xl p-8 text-white mb-8">
          <h2 className="text-3xl font-bold mb-4">
            🚀 Passe à l'action maintenant
          </h2>
          <p className="text-lg mb-6">
            Accède à ton plan d'action personnalisé et à un suivi hebdomadaire pour atteindre tes objectifs.
          </p>
          
          <div className="bg-white/10 rounded-lg p-6 mb-6 backdrop-blur-sm">
            <h3 className="font-semibold text-xl mb-4">Ce que tu vas débloquer :</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="mr-3">✅</span>
                <span>Ton plan d'action détaillé et personnalisé</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✅</span>
                <span>Un suivi hebdomadaire avec des exercices pratiques</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✅</span>
                <span>Des ressources exclusives adaptées à ton profil</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✅</span>
                <span>Un tableau de bord pour suivre ta progression</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => router.push("/paywall")}
            className="w-full bg-white text-blue-600 font-bold py-4 px-8 rounded-lg text-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg"
          >
            Débloquer mon accompagnement - 25€/mois
          </button>
        </div>

        <div className="text-center">
          <button
            onClick={() => router.push("/")}
            className="text-gray-600 hover:text-gray-900"
          >
            ← Retour à l'accueil
          </button>
        </div>
      </div>
    </div>
  );
}
