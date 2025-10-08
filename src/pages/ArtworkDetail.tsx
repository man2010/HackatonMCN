import { useState, useEffect, useRef } from 'react';

import { useParams } from 'react-router-dom'; // 'Link' n'est pas utilisé dans le rendu final
import { useTranslation } from 'react-i18next';

import { getArtworkById } from '../data/data'; // Assurez-vous que le type de `artwork` est correct

import { useTheme } from '../contexts/ThemeContext'; // Import pour résoudre l'erreur `darkMode`
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Volume2Icon, VolumeX, Trophy, Award, BookOpen, CheckCircle, ZoomIn, ZoomOut } from "lucide-react";

import { Quiz, QuizQuestion } from '../components/Quiz';
import '@google/model-viewer';

// Définition de l'interface Badge (aucune erreur ici)
interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
}

// Définition des templates de badges (aucune erreur ici)
const badgeTemplates = {
  artwork_novice: {
    id: 'badge_artwork_novice',
    name: '🎯 Explorateur d\'œuvre',
    description: 'Premier quiz d\'œuvre terminé',
    icon: '🎯'
  },
  artwork_connaisseur: {
    id: 'badge_artwork_connaisseur',
    name: '🎨 Connaisseur d\'art',
    description: 'Score supérieur à 60% sur un quiz d\'œuvre',
    icon: '🎨'
  },
  artwork_expert: {
    id: 'badge_artwork_expert',
    name: '🏆 Expert d\'œuvre',
    description: 'Score supérieur à 80% sur un quiz d\'œuvre',
    icon: '🏆'
  },
  artwork_parfait: {
    id: 'badge_artwork_parfait',
    name: '💎 Maître de l\'œuvre',
    description: 'Score parfait 100% sur un quiz d\'œuvre',
    icon: '💎'
  }
};

export const ArtworkDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  // Utilisation de useTheme pour obtenir darkMode
  const { darkMode } = useTheme(); 
  
  const artwork = getArtworkById(id || '');

  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const imgRef = useRef<HTMLDivElement>(null);
  const startPos = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false); // Laissez cette déclaration ici pour l'utiliser

  const lang = i18n.language as 'fr' | 'en' | 'wo';

  // --- Conflit résolu : Déclaration unique de createArtworkQuiz dans un useCallback ou juste avant le premier appel ---
  // J'ai encapsulé la fonction dans un `useCallback` pour optimiser, car elle est réutilisée.
  // Cependant, pour simplifier et respecter la logique du code original, je la déclare juste en tant que fonction.
  // NOTE: Dans le code initial, cette fonction était déclarée DEUX FOIS, ce qui est une erreur.

  // **Fonction unifiée et corrigée**
  const createArtworkQuiz = (): QuizQuestion[] => {
    if (!artwork) return [];
    
    // Le code dans le bloc initial (avant le return JSX) était correct.
    const questions: QuizQuestion[] = [];

    // Question 1 : Quiz original de data.ts
    // NOTE: S'assurer que `artwork.quiz` est bien défini dans les données
    if (artwork.quiz) {
        questions.push({
            id: 1,
            question: artwork.quiz.question[lang],
            options: artwork.quiz.options[lang],
            correctAnswer: artwork.quiz.correctAnswer,
            explanation: t('quizExplanation1', 'Cette réponse se trouve dans la description de l\'œuvre.')
        });
    }

    // Question 2 : Sur la période
    const periodOptions = [artwork.period, "2000-2010", "1500-1600", "1800-1850"].filter((v, i, a) => a.indexOf(v) === i); // Filtre pour éviter les doublons
    questions.push({
      id: 2,
      question: lang === 'fr' ? "De quelle période date cette œuvre?" : 
                lang === 'en' ? "From which period does this artwork date?" :
                "Lan moy période bu liggéey bii?",
      options: periodOptions,
      correctAnswer: periodOptions.indexOf(artwork.period), // Index dynamique
      explanation: lang === 'fr' ? `Cette œuvre date de ${artwork.period}.` :
                    lang === 'en' ? `This artwork dates from ${artwork.period}.` :
                    `Liggéey bii dafa jóge ci ${artwork.period}.`
    });

    // Question 3 : Sur l'origine
    const originOptions = [artwork.origin, "Bamako, Mali", "Abidjan, Côte d'Ivoire", "Accra, Ghana"].filter((v, i, a) => a.indexOf(v) === i); // Filtre pour éviter les doublons
    questions.push({
      id: 3,
      question: lang === 'fr' ? "Quelle est l'origine géographique de cette œuvre?" :
                lang === 'en' ? "What is the geographical origin of this artwork?" :
                "Lan moy origine géographique bu liggéey bii?",
      options: originOptions,
      correctAnswer: originOptions.indexOf(artwork.origin), // Index dynamique
      explanation: lang === 'fr' ? `Cette œuvre vient de ${artwork.origin}.` :
                    lang === 'en' ? `This artwork comes from ${artwork.origin}.` :
                    `Liggéey bii dafa jóge ci ${artwork.origin}.`
    });

    // Question 4 : Sur la catégorie
    const categoryOptions = [artwork.category, "Art Moderne", "Sculptures", "Photographie"].filter((v, i, a) => a.indexOf(v) === i); // Filtre pour éviter les doublons
    questions.push({
      id: 4,
      question: lang === 'fr' ? "À quelle catégorie appartient cette œuvre?" :
                lang === 'en' ? "To which category does this artwork belong?" :
                "Lan moy catégorie bu liggéey bii?",
      options: categoryOptions,
      correctAnswer: categoryOptions.indexOf(artwork.category), // Index dynamique
      explanation: lang === 'fr' ? `Cette œuvre appartient à la catégorie "${artwork.category}".` :
                    lang === 'en' ? `This artwork belongs to the "${artwork.category}" category.` :
                    `Liggéey bii dafa nekk ci catégorie "${artwork.category}".`
    });

    // Question 5 : Sur la signification culturelle
    const culturalText = artwork.culturalSignificance[lang];
    const shortText = culturalText.length > 60 ? culturalText.slice(0, 60) + "..." : culturalText;
    
    questions.push({
      id: 5,
      question: lang === 'fr' ? "Quelle est l'importance culturelle de cette œuvre?" :
                lang === 'en' ? "What is the cultural importance of this artwork?" :
                "Lan moy importance culturelle bu liggéey bii?",
      options: lang === 'fr' ?
        [
          shortText,
          "Elle servait uniquement de décoration",
          "Elle était utilisée pour le commerce",
          "Elle n'avait pas de signification"
        ] :
        lang === 'en' ?
        [
          shortText,
          "It was used only for decoration",
          "It was used for trade",
          "It had no significance"
        ] :
        [
          shortText,
          "Dafa jëfandikoo wala décoration rekk",
          "Dañu koy jëfandikoo ci jàllante",
          "Amul signification"
        ],
      correctAnswer: 0,
      explanation: culturalText
    });

    return questions;
  };


  const quizQuestions = createArtworkQuiz();
  const hasQuiz = quizQuestions.length > 0;

  // Récupérer le score précédent pour cette œuvre
  const artworkScores = JSON.parse(localStorage.getItem('artwork_quiz_scores') || '{}');
  const previousScore = artworkScores[id || ''];

  const [activeTab, setActiveTab] = useState<'description' | 'history' | 'cultural'>('description');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [earnedBadges, setEarnedBadges] = useState<Badge[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [showQuiz, setShowQuiz] = useState(false);
  // `isDragging` a été déplacé en tant que `useRef` en haut

  // Fonction utilitaire pour l'extraction de texte (aucune erreur ici)
  const getActiveText = () => {
    if (!artwork) return '';
    switch (activeTab) {
      case 'description': return artwork.description[lang];
      case 'history': return artwork.history[lang];
      case 'cultural': return artwork.culturalSignificance[lang];
      default: return '';
    }
  };

  // Fonction pour la synthèse vocale (aucune erreur ici)
  const toggleSpeech = () => {
    const text = getActiveText();
    if (!text) return;
    if (isSpeaking) {
      speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'fr' ? 'fr-FR' : lang === 'en' ? 'en-US' : 'wo-SN';
      utterance.onend = () => setIsSpeaking(false);
      speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  // Gestion de la complétion du quiz (aucune erreur ici, j'ai enlevé la deuxième déclaration de `handleQuizComplete` et de `handleStartQuiz` en bas)
  const handleQuizComplete = (score: number, total: number) => {
    setFinalScore(score);
    setTotalQuestions(total);
    
    const percentage = (score / total) * 100;

    // Incrémenter le compteur de quiz complétés
    const quizzesCompleted = parseInt(localStorage.getItem('quizzesCompleted') || '0') + 1;
    localStorage.setItem('quizzesCompleted', quizzesCompleted.toString());

    // Sauvegarder le score pour cette œuvre
    const updatedArtworkScores = {
      ...artworkScores,
      [id || '']: {
        score,
        total,
        percentage,
        completedAt: new Date().toISOString()
      }
    };
    localStorage.setItem('artwork_quiz_scores', JSON.stringify(updatedArtworkScores));

    // Déterminer les badges gagnés
    const newBadges: Badge[] = [];
    const existingBadges = JSON.parse(localStorage.getItem('loa_badges') || '[]');
    const existingBadgeIds = existingBadges.map((b: Badge) => b.id);

    if (!existingBadgeIds.includes(badgeTemplates.artwork_novice.id)) {
      newBadges.push({
        ...badgeTemplates.artwork_novice,
        earnedAt: new Date().toISOString()
      });
    }

    if (percentage >= 60 && !existingBadgeIds.includes(badgeTemplates.artwork_connaisseur.id)) {
      newBadges.push({
        ...badgeTemplates.artwork_connaisseur,
        earnedAt: new Date().toISOString()
      });
    }

    if (percentage >= 80 && !existingBadgeIds.includes(badgeTemplates.artwork_expert.id)) {
      newBadges.push({
        ...badgeTemplates.artwork_expert,
        earnedAt: new Date().toISOString()
      });
    }

    if (percentage === 100 && !existingBadgeIds.includes(badgeTemplates.artwork_parfait.id)) {
      newBadges.push({
        ...badgeTemplates.artwork_parfait,
        earnedAt: new Date().toISOString()
      });
    }

    if (newBadges.length > 0) {
      const allBadges = [...existingBadges, ...newBadges];
      localStorage.setItem('loa_badges', JSON.stringify(allBadges));
      setEarnedBadges(newBadges);
    }

    setQuizCompleted(true);
    setShowQuiz(false);
  };

  const handleStartQuiz = () => {
    // Scroll vers le quiz
    const quizSection = document.getElementById('quiz-section');
    if (quizSection) {
      quizSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRestartQuiz = () => {
    setQuizCompleted(false);
    setFinalScore(0);
    setTotalQuestions(0);
    setEarnedBadges([]);
    // Scroll vers le quiz
    setTimeout(() => {
      const quizSection = document.getElementById('quiz-section');
      if (quizSection) {
        quizSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  useEffect(() => {
    speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [activeTab]);

  if (!artwork) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-xl">{t('artworkNotFound', 'Œuvre non trouvée')}</p>
      </div>
    );
  }

  // Calcul du pourcentage pour le rendu
  const percentage = quizCompleted ? (finalScore / totalQuestions) * 100 : 0;

  // Drag handlers (aucune erreur ici)
  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startPos.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    setOffset({ x: e.clientX - startPos.current.x, y: e.clientY - startPos.current.y });
  };

  const onMouseUp = () => {
    isDragging.current = false;
  };

  const onTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    const touch = e.touches[0];
    startPos.current = { x: touch.clientX - offset.x, y: touch.clientY - offset.y };
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const touch = e.touches[0];
    setOffset({ x: touch.clientX - startPos.current.x, y: touch.clientY - startPos.current.y });
  };

  const onTouchEnd = () => {
    isDragging.current = false;
  };
  
  // NOTE: J'ai retiré le bloc de code qui dupliquait les déclarations de `createArtworkQuiz`, 
  // `artworkScores`, `previousScore`, `handleQuizComplete`, `handleStartQuiz`, et `handleRestartQuiz`.


  return (
    <div className={`min-h-screen ${darkMode ? "bg-gray-800 text-gray-100" : "bg-gray-50 text-black"} py-8 px-4 md:px-12 transition-all duration-300`}>
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image interactive */}
        <div
          ref={imgRef}
          className="relative overflow-hidden rounded-lg cursor-grab"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="transition-transform duration-200 ease-out"
            style={{
              transform: `scale(${zoom}) translate(${offset.x}px, ${offset.y}px)`,
            }}
          >
            <img
              src={artwork.imageUrl}
              alt={artwork.title[lang]}
              className="w-full rounded-lg object-cover max-h-[500px]"
            />
          </div>

          {/* Zoom buttons */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            <button onClick={() => setZoom(prev => Math.min(prev + 0.2, 3))} className="bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-2 px-3 rounded-full">
              <ZoomIn size={20}/>
            </button>
            <button onClick={() => setZoom(prev => Math.max(prev - 0.2, 1))} className="bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-2 px-3 rounded-full">
              <ZoomOut size={20}/>
            </button>
          </div>

        </div>

        {/* Infos + Onglets */}
        <div className="flex flex-col">

          <h1 className={`text-3xl md:text-4xl font-bold ${darkMode ? 'text-yellow-400' : 'text-yellow-600'} mb-2`}>
            {artwork.title[lang]}
          </h1>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4 flex flex-wrap gap-2 md:gap-4`}>
            <span className="flex items-center gap-1"><i className="fas fa-calendar-alt"></i> {artwork.period}</span>
            <span className="flex items-center gap-1"><i className="fas fa-map-marker-alt"></i> {artwork.origin}</span>
            <span className="flex items-center gap-1"><i className="fas fa-tag"></i> {artwork.category}</span>
          </p>

          {/* Onglets */}
          <div className="mt-4 flex flex-col">
            <div className={`flex border-b ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}>
              {['description', 'history', 'cultural'].map((tab) => (
                <button
                  key={tab}
                  className={`px-4 py-2 font-medium ${activeTab === tab ? `border-b-2 border-yellow-400 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}` : darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors duration-300`}
                  onClick={() => setActiveTab(tab as 'description' | 'history' | 'cultural')}
                >
                  {t(tab, tab.charAt(0).toUpperCase() + tab.slice(1))}
                </button>
              ))}
            </div>

            <div className={`${darkMode ? 'bg-gray-700 text-gray-300 border border-gray-600' : 'bg-white text-gray-700 border border-gray-200'} p-6 rounded-b-lg shadow-md mt-2 min-h-[150px] flex flex-col transition-all duration-300`}>
              <p className="flex-grow">{getActiveText()}</p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
                <button
                  onClick={toggleSpeech}
                  className="flex items-center justify-center gap-2 bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-2 px-4 rounded transition-all duration-300 hover:shadow-lg"
                >
                  {isSpeaking ? <><VolumeX size={20} /> {t('stopReading', 'Arrêter')}</> : <><Volume2Icon size={20} /> {t('readDescription', 'Lire le texte')}</>}
                </button>

                {artwork.videoUrl && (
                  <a href={artwork.videoUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                    <button className="bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-2 px-4 rounded w-full transition-all duration-300 hover:shadow-lg">
                      {t('viewVideo', 'Voir la vidéo')}
                    </button>
                  </a>
                )}
              </div>
            </div>

          </div>
          
          {/* J'ai retiré le bloc `artwork.videoUrl` dupliqué ici */}
        </div>
      </div>


      {/* Section Quiz */}
      {hasQuiz && (
        <div id="quiz-section" className="mt-12">
          {!quizCompleted ? (
            // J'ai enlevé l'ancienne condition pour `showQuiz` car elle était toujours `false`
            <div className={`mt-6 ${darkMode ? 'bg-gray-900' : 'bg-gray-100'} rounded-lg p-6 border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>{t('artworkQuizTitle', `Quiz sur ${artwork.title[lang]}`)}</h2>
              <p className="mb-4">{t('quizIntro', 'Testez vos connaissances sur cette œuvre !')}</p>

              {/* Afficher le score précédent si disponible */}
              {previousScore && (
                <div className="mb-4 p-3 bg-blue-600/20 rounded text-blue-300 flex items-center gap-2">
                  <CheckCircle size={20} />
                  {t('previousScore', `Votre meilleur score précédent : {{score}}/{{total}} ({{percentage}}%)`, { 
                    score: previousScore.score, 
                    total: previousScore.total, 
                    percentage: previousScore.percentage.toFixed(0) 
                  })}
                </div>
              )}

              {/* Rendre le composant Quiz directement, puisque `showQuiz` était toujours `false` dans le state initial */}
              <Quiz
                questions={quizQuestions}
                onComplete={handleQuizComplete}
                title={`Quiz sur ${artwork.title[lang]}`} // Le titre est déjà dans le div parent, mais c'est pour le composant Quiz
              />

              {/* Si vous vouliez cacher le quiz initialement : 
              <button
                onClick={() => setShowQuiz(true)}
                className="w-full bg-yellow-600 text-black py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors mt-4"
              >
                {t('startQuiz', 'Commencer le Quiz')}
              </button>
              */}

            </div>
          ) : (
            <div className="bg-gray-800 rounded-xl p-8 border border-yellow-600/30 mt-6">
              <div className="text-center mb-6">
                <Trophy className="w-20 h-20 text-yellow-600 mx-auto mb-4" />
                <h2 className="text-3xl font-bold mb-2">{t('quizCompleted', 'Quiz Terminé !')}</h2>
                <p className="text-gray-400">{t('yourKnowledge', 'Vos connaissances sur cette œuvre')}</p>
              </div>

              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <div className="flex items-center justify-center mb-4">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-yellow-600">{finalScore}/{totalQuestions}</div>
                    <div className="text-2xl text-gray-400 mt-2">{percentage.toFixed(0)}%</div>
                  </div>
                </div>

                <div className="w-full bg-gray-700 rounded-full h-4 mb-4">
                  <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 h-4 rounded-full" style={{ width: `${percentage}%` }} />
                </div>

                <p className="text-center text-lg">
                  {percentage === 100 && "🎉 Parfait ! Vous maîtrisez cette œuvre !"}
                  {percentage >= 80 && percentage < 100 && "👏 Excellent ! Très bonne connaissance !"}
                  {percentage >= 60 && percentage < 80 && "👍 Bien joué ! Bonne compréhension !"}
                  {percentage < 60 && "💪 Continuez à explorer cette œuvre !"}
                </p>
              </div>

              {earnedBadges.length > 0 && (
                <div className="bg-gradient-to-r from-yellow-600/20 to-yellow-500/20 rounded-lg p-6 border border-yellow-600/50 mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Award className="w-6 h-6 text-yellow-600" />
                    <h3 className="text-xl font-bold">Nouveaux Badges Débloqués !</h3>
                  </div>
                  <div className="space-y-3">
                    {earnedBadges.map((badge) => (
                      <div key={badge.id} className="bg-gray-900/50 rounded-lg p-4 flex items-center gap-4 animate-pulse">
                        <div className="text-4xl">{badge.icon}</div>
                        <div>
                          <div className="font-bold text-yellow-600">{badge.name}</div>
                          <div className="text-sm text-gray-400">{badge.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={handleRestartQuiz}
                className="w-full bg-yellow-600 text-black py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors"
              >
                {t('retakeQuiz', 'Refaire le quiz')}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};