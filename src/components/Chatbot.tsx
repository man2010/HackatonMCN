import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
// import { useTranslation } from 'react-i18next'; // Erreur de résolution: Simulé ci-dessous
// import { useTheme } from '../contexts/ThemeContext'; // Erreur de résolution: Simulé ci-dessous

// ----------------------------------------------------------------------
// SIMULATIONS POUR DÉBLOQUER LA COMPILATION
// Si les imports ci-dessus échouent, nous simulons leur comportement minimal.
// Vous devrez réintroduire les vrais imports une fois les dépendances installées.
const useTranslation = () => ({
    t: (key: string, options: { defaultValue: string }) => options.defaultValue || key,
});
const useTheme = () => ({
    darkMode: true, // Forcé en mode sombre pour que le style soit visible
});
// ----------------------------------------------------------------------

// Mock des réponses du chatbot (basé sur la nouvelle version)
const responses = {
  bonjour: "Bonjour ! Je suis Lumina, votre guide virtuel du musée. Comment puis-je vous aider aujourd'hui ?",
  hello: "Hello! I'm Lumina, your virtual museum guide. How can I help you today?",
  salaam: "Salaam aleekum! Maa ngi Lumina, sa guide bu musée bi. Naka ma mën la dimbali?",
  
  "info pratique": "Le musée est ouvert du mardi au dimanche de 9h à 18h. Entrée : 2000 FCFA (adultes), 1000 FCFA (étudiants). Visite guidée disponible sur réservation.",
  "practical info": "The museum is open Tuesday to Sunday from 9am to 6pm. Entrance: 2000 FCFA (adults), 1000 FCFA (students). Guided tours available by reservation.",
  
  "histoire wolof": "Le Wolof est la langue la plus parlée au Sénégal. Notre collection comprend des œuvres qui racontent l'histoire des royaumes wolofs, notamment le royaume du Cayor et du Baol.",
  "wolof history": "Wolof is the most spoken language in Senegal. Our collection includes works that tell the story of Wolof kingdoms, particularly the Cayor and Baol kingdoms.",
  
  horaire: "Le musée est ouvert du mardi au dimanche de 9h à 18h. Fermé le lundi.",
  hours: "The museum is open Tuesday to Sunday from 9am to 6pm. Closed on Mondays.",
  
  tarif: "Tarifs d'entrée : Adultes 2000 FCFA, Étudiants 1000 FCFA, Enfants (-12 ans) gratuit, Groupes (10+) 1500 FCFA/personne.",
  price: "Entrance fees: Adults 2000 FCFA, Students 1000 FCFA, Children (under 12) free, Groups (10+) 1500 FCFA/person.",
  
  collection: "Notre collection comprend plus de 500 œuvres d'art africain : sculptures, masques, textiles traditionnels, instruments de musique, et objets rituels.",
  
  visite: "Vous pouvez explorer le musée de plusieurs façons : visite physique, visite virtuelle 360°, ou expérience en réalité augmentée via notre application.",
  visit: "You can explore the museum in several ways: physical visit, 360° virtual tour, or augmented reality experience via our app.",
  
  default: "Je suis désolé, je n'ai pas compris votre question. Essayez de me demander les horaires, tarifs, informations sur la collection ou l'histoire wolof."
};

interface Message {
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export const Chatbot = () => {
  const { t } = useTranslation();
  // NOTE: On utilise la valeur simulée de darkMode
  const { darkMode } = useTheme(); 

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      // Utilisation de la traduction simulée
      text: t('chatbot.greeting', { defaultValue: "Bonjour ! Je suis Lumina 🌟, votre assistant virtuel. Posez-moi des questions sur le musée, les horaires, la collection ou l'histoire culturelle !" }),
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // S'assure que le scroll est mis à jour à chaque nouveau message
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase().trim();
    
    // Recherche de mots-clés dans le message
    for (const [key, value] of Object.entries(responses)) {
      if (message.includes(key)) {
        return value;
      }
    }
    
    // Retourne la réponse par défaut, en utilisant la traduction simulée
    return t('chatbot.defaultResponse', { defaultValue: responses.default });
  };

  const handleSend = () => {
    if (!input.trim()) return;

    // 1. Ajouter le message de l'utilisateur
    const userMessage: Message = {
      text: input,
      isUser: true,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);

    // 2. Simuler un délai de réponse pour le bot
    setTimeout(() => {
      const botResponse: Message = {
        text: getResponse(input),
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 500);

    setInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Bouton flottant */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-yellow-600 text-black rounded-full shadow-lg hover:bg-yellow-500 transition-all duration-300 z-50 flex items-center justify-center hover:scale-110"
        aria-label={t('chatbot.ariaLabel', { defaultValue: "Chatbot Lumina" })}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Fenêtre du chatbot avec support du thème (forcé en mode sombre pour la compilation) */}
      {isOpen && (
        <div 
          className={`fixed bottom-24 right-6 w-80 h-96 
          ${darkMode ? 'bg-gray-700 border-yellow-600' : 'bg-white border-gray-300'} 
          border rounded-lg shadow-xl z-50 flex flex-col transition-all duration-300`}
        >
          {/* En-tête */}
          <div className="bg-yellow-600 text-black p-4 rounded-t-lg font-bold flex items-center gap-2">
            <MessageCircle size={20} />
            <span>{t('chatbot.title', { defaultValue: 'Lumina - Assistant Virtuel' })}</span>
          </div>

          {/* Zone de messages */}
          <div 
            className={`flex-1 p-4 overflow-y-auto space-y-3 
            ${darkMode ? 'text-gray-100' : 'text-black'}`}
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-xl shadow-md text-sm ${
                    message.isUser
                      ? 'bg-yellow-600 text-black'
                      // Style de la réponse du bot, adapté au thème
                      : darkMode 
                        ? 'bg-gray-900 text-white border border-gray-600'
                        : 'bg-gray-100 text-black border border-gray-300'
                  }`}
                >
                  <p>{message.text}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Zone de saisie */}
          <div className={`p-4 border-t ${darkMode ? 'border-yellow-600/30' : 'border-gray-300'}`}>
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                // Correction du typage de l'événement onChange
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)} 
                onKeyPress={handleKeyPress}
                placeholder={t('chatbot.placeholder', { defaultValue: "Posez votre question..." })}
                // Style de l'input, adapté au thème
                className={`flex-1 px-3 py-2 rounded-lg border focus:outline-none focus:border-yellow-600 text-sm 
                  ${darkMode 
                    ? 'bg-gray-800 text-white border-gray-700 focus:ring-yellow-600' 
                    : 'bg-white text-black border-gray-300 focus:ring-yellow-600'
                  }`}
              />
              <button
                onClick={handleSend}
                className="p-2 bg-yellow-600 text-black rounded-lg hover:bg-yellow-500 transition-colors hover:shadow-md"
                aria-label={t('chatbot.send', { defaultValue: "Envoyer" })}
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
