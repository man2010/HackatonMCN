// src/pages/QuizPage.tsx
import { useState } from 'react';
import { Trophy, Award, Star, Home } from 'lucide-react';
import { Quiz, QuizQuestion } from '../components/Quiz';
import { saveQuizResult, getQuizResults, getBadges } from '../utils/localStorageHelpers';
import { useTheme } from '../contexts/ThemeContext';

// Questions sur la culture et l'art africain en général
const culturalQuizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Que représente principalement cette tapisserie historique wolof?",
    options: ["Des batailles", "Des migrations", "Des mariages", "Des récoltes"],
    correctAnswer: 0,
    explanation: "Les tapisseries historiques wolof représentent souvent des scènes de batailles importantes et des événements marquants de l'histoire des royaumes."
  },
  {
    id: 2,
    question: "Quel royaume wolof était connu pour sa puissance militaire?",
    options: ["Sine", "Cayor", "Saloum", "Walo"],
    correctAnswer: 1,
    explanation: "Le royaume du Cayor était réputé pour sa puissance militaire et ses Damel (rois) guerriers qui ont résisté aux invasions."
  },
  {
    id: 3,
    question: "Quelle est la signification des masques traditionnels dans la culture wolof?",
    options: ["Décoration uniquement", "Protection spirituelle et connexion ancestrale", "Commerce", "Jeux"],
    correctAnswer: 1,
    explanation: "Les masques traditionnels avaient une fonction spirituelle et protectrice importante, servant d'intermédiaires avec les ancêtres."
  },
  {
    id: 4,
    question: "Quel instrument est emblématique de la musique wolof?",
    options: ["Djembé", "Kora", "Sabar", "Balafon"],
    correctAnswer: 2,
    explanation: "Le Sabar est l'instrument de percussion emblématique de la culture wolof, présent dans toutes les célébrations importantes."
  },
  {
    id: 5,
    question: "Que symbolise la couleur jaune dans les textiles traditionnels sénégalais?",
    options: ["La mort", "La richesse et la royauté", "La guerre", "L'eau"],
    correctAnswer: 1,
    explanation: "Le jaune symbolise la richesse, la royauté et la prospérité dans les textiles traditionnels sénégalais."
  },
  {
    id: 6,
    question: "Qui étaient les griots dans la société wolof?",
    options: ["Des guerriers", "Des gardiens de la tradition orale et de l'histoire", "Des agriculteurs", "Des commerçants"],
    correctAnswer: 1,
    explanation: "Les griots (gewël) étaient les gardiens de la tradition orale, responsables de la transmission de l'histoire et des généalogies."
  },
  {
    id: 7,
    question: "Quel matériau était utilisé pour les sculptures traditionnelles?",
    options: ["Plastique", "Bois précieux et ébène", "Verre", "Aluminium"],
    correctAnswer: 1,
    explanation: "Les sculpteurs utilisaient des bois précieux comme l'ébène, choisis pour leur durabilité et leur valeur symbolique."
  },
  {
    id: 8,
    question: "Quelle caste était responsable de la poterie traditionnelle?",
    options: ["Les guerriers", "Les laobé (potières)", "Les rois", "Les forgerons"],
    correctAnswer: 1,
    explanation: "Les laobé, caste de potières, étaient les spécialistes du modelage de l'argile et de la création de poteries."
  },
  {
    id: 9,
    question: "Que représentait le nombre de rangs de perles dans les parures royales?",
    options: ["L'âge du porteur", "Le rang social et le pouvoir", "La richesse en bétail", "Le nombre d'enfants"],
    correctAnswer: 1,
    explanation: "Plus le nombre de rangs de perles était élevé, plus le rang social et le pouvoir du porteur étaient importants."
  },
  {
    id: 10,
    question: "Comment se transmettait le savoir artisanal dans la société wolof traditionnelle?",
    options: ["Par des livres", "De génération en génération au sein des familles", "À l'école", "Par internet"],
    correctAnswer: 1,
    explanation: "Les savoirs artisanaux se transmettaient oralement de génération en génération, de maître à apprenti, au sein des familles d'artisans."
  }
];

export default function QuizPage() {
  const { darkMode } = useTheme();

  const [quizCompleted, setQuizCompleted] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [showQuiz, setShowQuiz] = useState(true);

  const handleQuizComplete = (score: number, total: number) => {
    setFinalScore(score);
    setTotalQuestions(total);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const percentage = (score / total) * 100;

    saveQuizResult({
      quizId: 'cultural_quiz_wolof',
      quizTitle: 'Quiz Culture Wolof',
      score,
      totalQuestions: total,
      completed: true,
      duration: '5min'
    });

    setQuizCompleted(true);
    setShowQuiz(false);
  };

  const handleRestart = () => {
    setShowQuiz(true);
    setQuizCompleted(false);
    setFinalScore(0);
    setTotalQuestions(0);
  };

  const percentage = quizCompleted ? (finalScore / totalQuestions) * 100 : 0;

  const quizResults = getQuizResults();
  const badges = getBadges();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const completedQuizzes = quizResults.filter((q: { completed: any; }) => q.completed).length;
  const totalBadges = badges.length;

  // Styles dynamiques selon le thème
  const bgPage = darkMode ? 'bg-gradient-to-b from-gray-900 to-black' : 'bg-gradient-to-b from-yellow-50 to-white';
  const textColor = darkMode ? 'text-white' : 'text-gray-900';
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
  const innerCard = darkMode ? 'bg-gray-900' : 'bg-yellow-100';
  const textMuted = darkMode ? 'text-gray-400' : 'text-gray-600';
  const btnBack = darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-yellow-300 text-black hover:bg-yellow-200';
  const borderColor = darkMode ? 'border-yellow-600/30' : 'border-yellow-400/30';

  return (
    <div className={`min-h-screen ${bgPage} ${textColor} p-6 transition-colors duration-500`}>
      {showQuiz ? (
        <Quiz
          questions={culturalQuizQuestions}
          onComplete={handleQuizComplete}
          title="Quiz Culture Wolof"
        />
      ) : (
        <div className="max-w-2xl mx-auto">
          <div className={`${cardBg} rounded-xl p-8 ${borderColor} border mb-6`}>
            <div className="text-center mb-6">
              <Trophy className="w-20 h-20 text-yellow-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-2">Quiz Terminé !</h2>
              <p className={`${textMuted}`}>Voici vos résultats</p>
            </div>

            <div className={`${innerCard} rounded-lg p-6 mb-6`}>
              <div className="flex items-center justify-center mb-4">
                <div className="text-center">
                  <div className="text-6xl font-bold text-yellow-600">{finalScore}/{totalQuestions}</div>
                  <div className={`text-2xl ${textMuted} mt-2`}>{percentage.toFixed(0)}%</div>
                </div>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-300'} w-full rounded-full h-4 mb-4`}>
                <div
                  className="bg-gradient-to-r from-yellow-600 to-yellow-500 h-4 rounded-full transition-all duration-1000"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <p className="text-center text-lg">
                {percentage === 100 && "🎉 Parfait ! Vous êtes un véritable expert !"}
                {percentage >= 80 && percentage < 100 && "👏 Excellent ! Très belle performance !"}
                {percentage >= 60 && percentage < 80 && "👍 Bien joué ! Bonne connaissance !"}
                {percentage < 60 && "💪 Continuez à apprendre, vous progressez !"}
              </p>
            </div>

            <div className={`${innerCard} rounded-lg p-4 mb-6`}>
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <Star className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <div className={`text-sm ${textMuted}`}>Quiz complétés</div>
                  <div className="text-2xl font-bold">{completedQuizzes}</div>
                </div>
                <div className="text-center">
                  <Award className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <div className={`text-sm ${textMuted}`}>Badges totaux</div>
                  <div className="text-2xl font-bold">{totalBadges}</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleRestart}
                className="flex-1 bg-yellow-600 text-black py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors"
              >
                Recommencer
              </button>
              <button
                onClick={() => window.location.href = '/'}
                className={`flex-1 ${btnBack} py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2`}
              >
                <Home size={20} />
                Accueil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
