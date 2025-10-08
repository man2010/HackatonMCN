import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { getAuthUser, getUserProgress } from '../utils/localStorageHelpers';
import { Link } from 'react-router-dom';
import { Play, Award, Star, Lock, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

// Interfaces pour les vidéos
interface Video {
  id: number;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  duration: string;
  points: number;
  category: string;
}

interface VideoBadge {
  id: number;
  name: string;
  icon: string;
  minScore: number;
  description: string;
}

interface VideoProgress {
  score: number;
  watchedVideos: number[];
  badges: number[];
}

export const Account = () => {
  const { t } = useTranslation();
  const { darkMode } = useTheme();
  const user = getAuthUser();
  const progress = getUserProgress();

  // État pour les vidéos
  const [videoProgress, setVideoProgress] = useState<VideoProgress>(() => {
    const stored = localStorage.getItem('loa_video_progress');
    return stored ? JSON.parse(stored) : { score: 0, watchedVideos: [], badges: [] };
  });
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [showNotification, setShowNotification] = useState(false);

  // Liste des vidéos
  const videos: Video[] = [
    {
      id: 1,
      title: "L'île de Gorée – mémoire de l'esclavage",
      description: "Un voyage sur l'île de Gorée, symbole de la traite négrière au Sénégal.",
      videoUrl: "videos/video1.mp4",
      thumbnail: "images/img1.jpg",
      duration: "3 min",
      points: 60,
      category: "Histoire"
    },
    {
      id: 2,
      title: "L'histoire du royaume du Djolof",
      description: "Découvrez le puissant empire du Djolof, un des royaumes historiques du Sénégal.",
      videoUrl: "videos/video2.mp4",
      thumbnail: "images/img2.jpg",
      duration: "1 min",
      points: 70,
      category: "Histoire"
    },
    {
      id: 3,
      title: "La culture sénégalaise expliquée",
      description: "Les traditions, la gastronomie et les valeurs du peuple sénégalais.",
      videoUrl: "videos/video3.mp4",
      thumbnail: "images/img3.jpg",
      duration: "2 min",
      points: 50,
      category: "Culture"
    },
    {
      id: 4,
      title: "Le Sabar – danse traditionnelle du Sénégal",
      description: "Découvrez le rythme et l'énergie du Sabar, danse emblématique du Sénégal.",
      videoUrl: "videos/video3.mp4",
      thumbnail: "images/img4.jpg",
      duration: "2 min",
      points: 55,
      category: "Musique"
    },
    {
      id: 5,
      title: "Cheikh Anta Diop : le savant africain visionnaire",
      description: "Portrait du grand historien et penseur sénégalais Cheikh Anta Diop.",
      videoUrl: "videos/video2.mp4",
      thumbnail: "images/img1.jpg",
      duration: "1 min",
      points: 100,
      category: "Histoire"
    },
    {
      id: 6,
      title: "Saint-Louis du Sénégal, patrimoine mondial de l'UNESCO",
      description: "Un voyage à travers l'histoire et l'architecture coloniale de Saint-Louis.",
      videoUrl: "videos/video1.mp4",
      thumbnail: "images/img4.jpg",
      duration: "10 min",
      points: 3,
      category: "Patrimoine"
    }
  ];

  // Sauvegarde dans localStorage
  useEffect(() => {
    localStorage.setItem('loa_video_progress', JSON.stringify(videoProgress));
  }, [videoProgress]);

  // Marquer une vidéo comme vue
  const handleVideoComplete = (video: Video) => {
    if (!videoProgress.watchedVideos.includes(video.id)) {
      const newProgress = {
        ...videoProgress,
        score: videoProgress.score + video.points,
        watchedVideos: [...videoProgress.watchedVideos, video.id]
      };
      setVideoProgress(newProgress);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    }
  };

  // Si pas d'utilisateur connecté
  if (!user) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-100 text-gray-900'} flex items-center justify-center transition-all duration-300`}>
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#D4AF37] mb-4">{t('account.title')}</h1>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>{t('account.loginRequired')}</p>
          <Link to="/auth" className="px-6 py-3 bg-[#D4AF37] text-black rounded-lg font-semibold hover:bg-yellow-500 transition-all duration-300">
            {t('auth.login')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-100'} py-12 transition-all duration-300`}>
      <div className="container mx-auto px-4">
        {/* En-tête avec le nom de l'utilisateur */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#D4AF37] mb-2">{t('account.title')}</h1>
          <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Bienvenue, <span className="font-bold text-[#D4AF37]">{user.name}</span>
          </p>
        </div>

        {/* Notification */}
        {showNotification && (
          <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-xl z-50 animate-bounce">
            🎉 Vidéo complétée ! Points gagnés !
          </div>
        )}

        {/* Section 1: Statistiques utilisateur */}
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg mb-8 shadow-lg`}>
          <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>📊 Mes Statistiques</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Score Total */}
            <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} p-6 rounded-lg text-center flex flex-col items-center justify-between`}>
              <div className="flex items-center justify-center w-16 h-16 bg-[#D4AF37] rounded-full mb-4">
                <Star className="text-black" size={28} />
              </div>
              <p className="text-3xl font-bold text-[#D4AF37] mb-2">{(progress?.score ?? 0) + videoProgress.score}</p>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-lg font-medium`}>Score Total</p>
            </div>

            {/* Badges Vidéo */}
            <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} p-6 rounded-lg text-center flex flex-col items-center justify-between`}>
              <div className="flex items-center justify-center w-16 h-16 bg-[#D4AF37] rounded-full mb-4">
                <Award className="text-black" size={28} />
              </div>
              <p className="text-3xl font-bold text-[#D4AF37] mb-2">{videoProgress.badges.length}</p>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-lg font-medium`}>Badges Vidéo</p>
            </div>

            {/* Vidéos Vues */}
            <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} p-6 rounded-lg text-center flex flex-col items-center justify-between`}>
              <div className="flex items-center justify-center w-16 h-16 bg-[#D4AF37] rounded-full mb-4">
                <Play className="text-black" size={28} />
              </div>
              <p className="text-3xl font-bold text-[#D4AF37] mb-2">{videoProgress.watchedVideos.length}</p>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-lg font-medium`}>Vidéos Vues</p>
            </div>
          </div>
        </div>

        {/* Section 2: Galerie vidéos */}
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg mb-8 shadow-lg`}>
          <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map(video => {
              const watched = videoProgress.watchedVideos.includes(video.id);
              return (
                <div
                  key={video.id}
                  className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer`}
                  onClick={() => setSelectedVideo(video)}
                >
                  <div className="relative">
                    <img src={video.thumbnail} alt={video.title} className="w-full h-48 object-cover" />
                    {watched && (
                      <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                        ✓ Vue
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <div className="bg-[#D4AF37] text-black rounded-full p-4">
                        <Play size={32} />
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>{video.title}</h3>
                      <span className="bg-[#D4AF37] text-black px-2 py-1 rounded text-sm font-bold">
                        +{video.points}
                      </span>
                    </div>
                    <p className={`text-sm mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{video.description}</p>
                    <div className="flex justify-between items-center">
                      <span className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                        ⏱ {video.duration}
                      </span>
                      <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs">
                        {video.category}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

       

        {/* Modal vidéo */}
        {selectedVideo && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <div
              className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 max-w-4xl w-full`}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {selectedVideo.title}
                </h3>
                <button onClick={() => setSelectedVideo(null)} className={`${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}>
                  <X size={28} />
                </button>
              </div>
              
              <div className="aspect-video rounded-lg overflow-hidden mb-4 bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src={selectedVideo.videoUrl}
                  title={selectedVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  onLoad={() => setTimeout(() => handleVideoComplete(selectedVideo), 5000)}
                ></iframe>
              </div>
              
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-4`}>
                {selectedVideo.description}
              </p>
              <div className="flex justify-between items-center">
                <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Durée: {selectedVideo.duration}
                </span>
                <span className="bg-[#D4AF37] text-black px-4 py-2 rounded-lg font-bold">
                  +{selectedVideo.points} points
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};