"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PaywallPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async () => {
    setIsLoading(true);
    
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const { url } = await response.json();
      
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error("Erreur lors de la création de la session:", error);
      alert("Une erreur est survenue. Veuillez réessayer.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Débloque ton potentiel
          </h1>
          <p className="text-xl text-gray-600">
            Un accompagnement complet pour transformer ta vie professionnelle
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-blue-600">
            {/* Badge */}
            <div className="bg-blue-600 text-white text-center py-3 font-semibold">
              🎯 OFFRE DE LANCEMENT
            </div>

            <div className="p-8">
              {/* Price */}
              <div className="text-center mb-8">
                <div className="text-5xl font-bold text-gray-900 mb-2">
                  25€
                  <span className="text-2xl text-gray-500">/mois</span>
                </div>
                <p className="text-gray-600">Résilie à tout moment</p>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <span className="text-2xl mr-3">✨</span>
                  <div>
                    <h3 className="font-semibold">Plan d'action personnalisé</h3>
                    <p className="text-sm text-gray-600">
                      Basé sur tes réponses au questionnaire
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="text-2xl mr-3">📅</span>
                  <div>
                    <h3 className="font-semibold">Suivi hebdomadaire</h3>
                    <p className="text-sm text-gray-600">
                      Un email chaque semaine avec des actions concrètes
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="text-2xl mr-3">🎯</span>
                  <div>
                    <h3 className="font-semibold">Exercices pratiques</h3>
                    <p className="text-sm text-gray-600">
                      Des outils pour passer à l'action immédiatement
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="text-2xl mr-3">📊</span>
                  <div>
                    <h3 className="font-semibold">Tableau de bord</h3>
                    <p className="text-sm text-gray-600">
                      Suis ta progression semaine après semaine
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="text-2xl mr-3">🎁</span>
                  <div>
                    <h3 className="font-semibold">Ressources exclusives</h3>
                    <p className="text-sm text-gray-600">
                      Templates, guides et outils téléchargeables
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={handleSubscribe}
                disabled={isLoading}
                className={`w-full py-4 px-8 rounded-lg font-bold text-lg transition-all duration-200 shadow-lg ${
                  isLoading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white hover:shadow-xl"
                }`}
              >
                {isLoading ? "Redirection..." : "Commencer maintenant"}
              </button>

              <p className="text-center text-xs text-gray-500 mt-4">
                Paiement sécurisé par Stripe • Sans engagement
              </p>
            </div>
          </div>
        </div>

        {/* Trust elements */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-6 text-gray-600">
            <div className="flex items-center">
              <span className="mr-2">🔒</span>
              <span className="text-sm">Paiement sécurisé</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">✅</span>
              <span className="text-sm">Sans engagement</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">💳</span>
              <span className="text-sm">Résiliation facile</span>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => router.push("/result")}
            className="text-gray-600 hover:text-gray-900"
          >
            ← Retour aux résultats
          </button>
        </div>
      </div>
    </div>
  );
}
