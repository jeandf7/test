"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    // Dans une vraie application, vous récupéreriez l'email depuis la session Stripe
    // Pour le MVP, on simule juste
    if (sessionId) {
      console.log("Session ID:", sessionId);
    }
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white px-4 py-12">
      <div className="max-w-3xl mx-auto text-center">
        {/* Success icon */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full">
            <svg
              className="w-12 h-12 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        {/* Success message */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Bienvenue dans Wake Up Call ! 🎉
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Ton paiement a été confirmé avec succès
        </p>

        {/* What's next */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8 text-left">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            📬 Et maintenant ?
          </h2>

          <div className="space-y-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-blue-600 font-bold">1</span>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">
                  Consulte ta boîte mail
                </h3>
                <p className="text-gray-600">
                  Tu vas recevoir un email de confirmation avec ton plan d'action personnalisé dans les prochaines minutes.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-purple-600 font-bold">2</span>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">
                  Ton premier suivi hebdomadaire
                </h3>
                <p className="text-gray-600">
                  Chaque lundi matin, tu recevras un email avec des actions concrètes à réaliser.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-green-600 font-bold">3</span>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">
                  Accède à ton tableau de bord
                </h3>
                <p className="text-gray-600">
                  Ton lien d'accès personnel t'a été envoyé par email. Garde-le précieusement !
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Info box */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-8">
          <p className="text-gray-700">
            <strong>💡 Astuce :</strong> Ajoute notre adresse email à tes contacts pour ne manquer aucun suivi hebdomadaire.
          </p>
        </div>

        {/* CTA */}
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Retour à l'accueil
          </Link>
        </div>

        {/* Support */}
        <div className="mt-12 text-sm text-gray-500">
          <p>
            Une question ? Réponds simplement à l'email de confirmation que tu vas recevoir.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center">
        <div className="text-center">Chargement...</div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
