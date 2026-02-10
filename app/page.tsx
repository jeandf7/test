import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4">
      <main className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
          Wake Up Call
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-4">
          Il est temps de trouver ta voie
        </p>
        <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
          Un questionnaire personnalisé pour découvrir ton potentiel et passer à l'action.
        </p>
        
        <Link
          href="/questionnaire/1"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
        >
          Commencer maintenant
        </Link>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-semibold text-lg mb-2">Clarté</h3>
            <p className="text-gray-600">
              Identifie ce qui compte vraiment pour toi
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-3">🚀</div>
            <h3 className="font-semibold text-lg mb-2">Action</h3>
            <p className="text-gray-600">
              Un plan concret pour avancer
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-3">💪</div>
            <h3 className="font-semibold text-lg mb-2">Suivi</h3>
            <p className="text-gray-600">
              Un accompagnement hebdomadaire personnalisé
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-16 text-gray-400 text-sm">
        © 2026 Wake Up Call. Tous droits réservés.
      </footer>
    </div>
  );
}
