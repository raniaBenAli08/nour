import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';

const PresentationSlides = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const slides = [
    {
      title: 'Les Difficultés Économiques des Usines',
      subtitle:
        "Impact de l'augmentation des coûts et du manque de matières premières",
      content: (
        <div className="flex items-center justify-center h-full">
          <div className="text-center space-y-8">
            <div className="text-9xl">🏭</div>
            <p className="text-4xl text-gray-700">
              Projet présenté par :{' '}
              <span className="font-bold">Nour Islem Aidi</span>
            </p>
            <p className="text-3xl text-gray-600">
              Classe : 2ème Économie et Gestion 3
            </p>
            <p className="text-3xl text-gray-600">
              Professeur : <span className="font-bold">Madame Emna</span>
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Pourquoi j'ai choisi ce projet ?",
      content: (
        <div className="space-y-4 text-left">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-bold text-blue-800 mb-2 text-xl">
              🎯 Raison 1 : Un problème actuel
            </h3>
            <p className="text-lg">
              Ce problème touche beaucoup d'usines en Tunisie et dans le monde
              aujourd'hui.
            </p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-bold text-green-800 mb-2 text-xl">
              👨‍👩‍👧‍👦 Raison 2 : Impact sur les familles
            </h3>
            <p className="text-lg">
              La hausse du chômage affecte directement la vie des gens autour de
              nous.
            </p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-bold text-purple-800 mb-2 text-xl">
              📚 Raison 3 : Sujet complet
            </h3>
            <p className="text-lg">
              Ce problème permet d'étudier plusieurs concepts économiques :
              coûts, production, emploi, inflation.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "D'où est venue l'idée de ce projet ?",
      content: (
        <div className="space-y-4">
          <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
            <h3 className="font-bold text-yellow-800 mb-2 text-xl">
              📰 Les actualités
            </h3>
            <p className="text-lg">
              J'ai entendu aux informations que plusieurs usines ferment ou
              réduisent leur production à cause de l'augmentation des prix.
            </p>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
            <h3 className="font-bold text-orange-800 mb-2 text-xl">
              🌍 La situation mondiale
            </h3>
            <p className="text-lg">
              Après la pandémie et les conflits internationaux, les matières
              premières sont devenues plus chères et difficiles à trouver.
            </p>
          </div>
          <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
            <h3 className="font-bold text-red-800 mb-2 text-xl">
              🏠 L'observation locale
            </h3>
            <p className="text-lg">
              Certaines usines dans notre région ont des difficultés, et cela
              affecte l'économie locale.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Le Problème en Détail',
      content: (
        <div className="space-y-4">
          <div className="bg-red-100 p-4 rounded-lg">
            <h3 className="font-bold text-red-900 mb-3 text-2xl">
              ⚠️ Les Causes :
            </h3>
            <ul className="space-y-2 text-left text-base">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>
                  <strong>Augmentation des coûts :</strong> Le prix des matières
                  premières (fer, plastique, coton) a beaucoup augmenté
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>
                  <strong>Manque de matières premières :</strong> Difficultés
                  d'importation et de transport
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>
                  <strong>Coûts de l'énergie :</strong> L'électricité et le
                  carburant sont plus chers
                </span>
              </li>
            </ul>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-bold text-gray-900 mb-3 text-3xl">
              📉 Les Conséquences :
            </h3>
            <ul className="space-y-2 text-left text-lg">
              <li>→ Baisse de la production des usines</li>
              <li>→ Augmentation du chômage</li>
              <li>→ Baisse du pouvoir d'achat des familles</li>
              <li>→ Impact négatif sur l'économie nationale</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: 'Solutions Proposées - Partie 1',
      content: (
        <div className="space-y-3">
          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-600">
            <h3 className="font-bold text-green-900 mb-2 text-xl">
              💡 Solution 1 : Aide de l'État
            </h3>
            <p className="text-lg">
              L'État peut donner des subventions aux usines ou réduire les taxes
              pour les aider à payer leurs coûts.
            </p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
            <h3 className="font-bold text-blue-900 mb-2 text-xl">
              💡 Solution 2 : Production Locale
            </h3>
            <p className="text-lg">
              Encourager la production locale de matières premières pour ne pas
              dépendre seulement des importations.
            </p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-600">
            <h3 className="font-bold text-purple-900 mb-2 text-xl">
              💡 Solution 3 : Innovation Technologique
            </h3>
            <p className="text-lg">
              Utiliser de nouvelles technologies pour réduire les coûts de
              production et économiser l'énergie.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Solutions Proposées - Partie 2',
      content: (
        <div className="space-y-3">
          <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-600">
            <h3 className="font-bold text-yellow-900 mb-2 text-xl">
              💡 Solution 4 : Partenariats
            </h3>
            <p className="text-lg">
              Créer des partenariats entre plusieurs usines pour acheter les
              matières premières ensemble à prix réduit.
            </p>
          </div>
          <div className="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-600">
            <h3 className="font-bold text-indigo-900 mb-2 text-xl">
              💡 Solution 5 : Formation des Employés
            </h3>
            <p className="text-lg">
              Former les travailleurs pour améliorer leur productivité et
              réduire le gaspillage.
            </p>
          </div>
          <div className="bg-pink-50 p-4 rounded-lg border-l-4 border-pink-600">
            <h3 className="font-bold text-pink-900 mb-2 text-xl">
              💡 Solution 6 : Diversification
            </h3>
            <p className="text-lg">
              Les usines peuvent diversifier leurs produits pour ne pas dépendre
              d'une seule matière première.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Exemple Concret',
      content: (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg">
            <h3 className="font-bold text-blue-900 mb-3 text-2xl">
              📋 Cas Pratique : Usine de Textile
            </h3>
            <div className="space-y-3 text-left">
              <div className="bg-white p-3 rounded">
                <p className="font-semibold text-red-700 text-lg">Problème :</p>
                <p className="text-lg">
                  Le prix du coton a augmenté de 40%. L'usine ne peut plus
                  produire autant.
                </p>
              </div>
              <div className="bg-white p-3 rounded">
                <p className="font-semibold text-green-700 text-lg">
                  Solution appliquée :
                </p>
                <p className="text-lg">
                  L'usine a commencé à utiliser du coton recyclé (moins cher) et
                  a reçu une aide de l'État pour garder ses employés.
                </p>
              </div>
              <div className="bg-white p-3 rounded">
                <p className="font-semibold text-blue-700 text-lg">
                  Résultat :
                </p>
                <p className="text-lg">
                  L'usine a pu continuer à fonctionner et sauver 200 emplois.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Impact Économique Global',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-red-50 p-4 rounded-lg text-center">
              <div className="text-4xl mb-2">📉</div>
              <h4 className="font-bold text-red-800 text-xl">Sans Solutions</h4>
              <ul className="text-lg mt-2 text-left">
                <li>• Plus de chômage</li>
                <li>• Moins de revenus</li>
                <li>• Économie faible</li>
              </ul>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <div className="text-4xl mb-2">📈</div>
              <h4 className="font-bold text-green-800 text-xl">
                Avec Solutions
              </h4>
              <ul className="text-lg mt-2 text-left">
                <li>• Emplois protégés</li>
                <li>• Production stable</li>
                <li>• Économie en croissance</li>
              </ul>
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-center font-semibold text-blue-900 text-lg">
              ⚡ Les solutions proposées peuvent aider à sauver l'économie et
              protéger les emplois !
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Conclusion',
      content: (
        <div className="space-y-6 text-center">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-purple-900 mb-4 text-2xl">
              📌 Points Clés :
            </h3>
            <div className="space-y-3 text-left text-base">
              <p>✓ L'augmentation des coûts est un problème réel et actuel</p>
              <p>
                ✓ Ce problème affecte les usines, les travailleurs et toute
                l'économie
              </p>
              <p>✓ Il existe plusieurs solutions possibles</p>
              <p>
                ✓ La coopération entre l'État, les usines et les travailleurs
                est essentielle
              </p>
            </div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="font-bold text-yellow-900 text-xl">
              💪 Ensemble, nous pouvons surmonter ces défis économiques !
            </p>
          </div>
          <p className="text-3xl">Merci pour votre attention ! 🙏</p>
        </div>
      ),
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleFullscreen = async () => {
    if (!containerRef.current) return;

    if (!isFullscreen) {
      try {
        if (containerRef.current.requestFullscreen) {
          await containerRef.current.requestFullscreen();
          setIsFullscreen(true);
        }
      } catch (err) {
        console.error('Error attempting to enable fullscreen:', err);
      }
    } else {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div
          ref={containerRef}
          className="bg-white rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold">Problème Économique</h1>
                <p className="text-sm opacity-90">
                  Économie et Gestion - 2ème Année
                </p>
              </div>
              <button
                onClick={handleFullscreen}
                className="bg-white text-blue-600 p-2 rounded-lg hover:bg-gray-100 transition"
                title={isFullscreen ? 'Quitter plein écran' : 'Plein écran'}
              >
                {isFullscreen ? (
                  <Minimize2 size={24} />
                ) : (
                  <Maximize2 size={24} />
                )}
              </button>
            </div>
          </div>

          <div className="p-12 min-h-[600px]">
            <h2 className="text-5xl font-bold text-gray-800 mb-6 text-center">
              {slides[currentSlide].title}
            </h2>
            {slides[currentSlide].subtitle && (
              <p className="text-2xl text-gray-600 mb-8 text-center">
                {slides[currentSlide].subtitle}
              </p>
            )}
            <div className="mt-8">{slides[currentSlide].content}</div>
          </div>

          <div className="bg-gray-100 p-6 flex justify-between items-center">
            <button
              onClick={prevSlide}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition disabled:opacity-50"
              disabled={currentSlide === 0}
            >
              <ChevronLeft size={20} />
              Précédent
            </button>

            <div className="text-gray-600 font-semibold">
              Diapositive {currentSlide + 1} / {slides.length}
            </div>

            <button
              onClick={nextSlide}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition disabled:opacity-50"
              disabled={currentSlide === slides.length - 1}
            >
              Suivant
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="bg-gray-50 p-4 flex justify-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition ${
                  index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body { margin: 0; }
          .print\\:hidden { display: none !important; }
          @page { margin: 0; size: landscape; }
        }
        
        div:fullscreen {
          background: white;
          display: flex;
          flex-direction: column;
          padding: 0;
          margin: 0;
        }
        
        div:fullscreen > div:first-child {
          margin: 0;
          padding: 0;
          border-radius: 0;
          display: flex;
          flex-direction: column;
          height: 100vh;
          max-width: 100%;
        }
        
        div:fullscreen .bg-white {
          border-radius: 0;
        }
        
        div:fullscreen [class*="min-h-"] {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
      `}</style>
    </div>
  );
};

export default PresentationSlides;
