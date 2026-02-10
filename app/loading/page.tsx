"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoadingPage() {
  const router = useRouter();

  useEffect(() => {
    // Simuler une analyse de 3 secondes
    const timer = setTimeout(() => {
      router.push("/result");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center px-4">
      <div className="max-w-md text-center">
        {/* Spinner animation */}
        <div className="mb-8 flex justify-center">
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
          </div>
        </div>

        {/* Loading text */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          Analyse en cours...
        </h2>
        <p className="text-gray-600 text-lg">
          Nous analysons tes réponses pour créer ton profil personnalisé
        </p>

        {/* Loading messages */}
        <div className="mt-12 space-y-3">
          <div className="flex items-center justify-center text-gray-500">
            <span className="animate-pulse">✨ Identification de tes forces...</span>
          </div>
          <div className="flex items-center justify-center text-gray-500 animation-delay-500">
            <span className="animate-pulse">🎯 Définition de tes objectifs...</span>
          </div>
          <div className="flex items-center justify-center text-gray-500 animation-delay-1000">
            <span className="animate-pulse">🚀 Création de ton plan d'action...</span>
          </div>
        </div>
      </div>
    </div>
  );
}
