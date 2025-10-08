// src/components/Header.tsx

import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
// Remplacement de Lucide-React pour le User/Logout par un seul élément User
import { Globe, Sun, Moon, Menu, X, User } from 'lucide-react'; 
import { useState, useRef, useEffect } from 'react';
import { changeLanguage, availableLanguages } from '../utils/i18n';
import { getAuthUser, removeAuthUser } from '../utils/localStorageHelpers';
import { useTheme } from '../contexts/ThemeContext';

// Composant pour le Dropdown Utilisateur (simplifie le Header principal)
const UserDropdown = ({ darkMode, authUser, handleLogout, navigate }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const dropdownRef = useRef(null);

  // Fermer le menu si l'utilisateur clique en dehors
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!authUser) {
    return (
      <Link
        to="/auth"
        className="px-4 py-2 bg-[#D4AF37] text-black font-semibold rounded-lg hover:bg-yellow-500 transition-all duration-300 text-center hover:shadow-lg"
      >
        Connexion
      </Link>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setShowUserMenu(!showUserMenu)}
        className={`flex items-center space-x-2 p-2 rounded-full ${darkMode ? 'text-gray-100 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'} transition-colors duration-300`}
        aria-label="Menu Utilisateur"
        type="button"
      >
        <User size={20} className="text-[#D4AF37]" />
      </button>

      {showUserMenu && (
        <div className={`absolute right-0 mt-3 w-48 ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'} border rounded-lg overflow-hidden shadow-xl transition-all duration-300 z-50`}>
          <Link
            to="/account"
            onClick={() => setShowUserMenu(false)}
            className={`w-full px-4 py-3 text-left font-medium flex items-center space-x-2 ${darkMode ? 'text-gray-100 hover:bg-gray-600' : 'text-gray-700 hover:bg-gray-100'} transition-colors duration-300`}
          >
            <User size={18} />
            <span>Mon Compte</span>
          </Link>
          {authUser.isAdmin && (
            <Link
              to="/admin"
              onClick={() => setShowUserMenu(false)}
              className={`w-full px-4 py-3 text-left font-medium flex items-center space-x-2 ${darkMode ? 'text-gray-100 hover:bg-gray-600' : 'text-gray-700 hover:bg-gray-100'} transition-colors duration-300`}
            >
              <span role="img" aria-label="admin">👑</span>
              <span>Dashboard Admin</span>
            </Link>
          )}
          <button
            onClick={() => {
              handleLogout();
              setShowUserMenu(false);
            }}
            className="w-full px-4 py-3 text-left text-red-500 font-medium hover:bg-red-500 hover:text-white transition-colors duration-300 flex items-center space-x-2"
            type="button"
          >
            <User size={18} />
            <span>Déconnexion</span>
          </button>
        </div>
      )}
    </div>
  );
};


export const Header = () => {
  const { i18n } = useTranslation();
  const { darkMode, toggleDarkMode } = useTheme();
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const authUser = getAuthUser();
  const navigate = useNavigate();

  const handleLanguageChange = (lng: 'fr' | 'en' | 'wo') => {
    changeLanguage(lng);
    setShowLangMenu(false);
  };

  const handleLogout = () => {
    removeAuthUser();
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'Accueil' },
    { to: '/catalogue', label: 'Catalogue' },
    { to: '/scan', label: 'Scanner QR' },
    { to: '/virtual-tour', label: 'Visite 360°' },
  ];

  // Le lien Admin est maintenant dans le UserDropdown, on le retire d'ici.
  // if (authUser?.isAdmin) {
  //   navLinks.push({ to: '/admin', label: 'Admin' });
  // }


  // Logo MCN Ultra Moderne et Exceptionnel
  const LogoMCN = () => (
    <Link to="/" className="flex items-center flex-shrink-0 group relative">
      <div className="relative flex items-center space-x-3">
        {/* Icône moderne avec effet glassmorphism */}
        <div className="relative">
          {/* Cercles animés en arrière-plan */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-[#D4AF37]/20 to-[#F4D03F]/20 blur-xl group-hover:blur-2xl transition-all duration-700 animate-pulse"></div>
          </div>
          
          {/* Container principal avec glassmorphism */}
          <div className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl backdrop-blur-sm ${darkMode ? 'bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-gray-700/50' : 'bg-gradient-to-br from-white/80 to-gray-50/80 border border-gray-200/50'} shadow-2xl group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 flex items-center justify-center overflow-hidden`}>
            
            {/* Effet de brillance animé */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#D4AF37]/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
            
            {/* Pattern géométrique africain moderne */}
            <svg className="w-8 h-8 sm:w-10 sm:h-10 relative z-10" viewBox="0 0 40 40" fill="none">
              {/* Forme centrale (M stylisé) */}
              <path d="M20 8L12 20L20 32L28 20L20 8Z" className="fill-[#D4AF37] group-hover:fill-[#F4D03F] transition-colors duration-500"/>
              {/* Accents géométriques */}
              <circle cx="20" cy="20" r="12" className="stroke-[#D4AF37] stroke-2 fill-none opacity-40 group-hover:opacity-70 transition-opacity duration-500"/>
              <path d="M20 5V15M20 25V35M5 20H15M25 20H35" className="stroke-[#D4AF37] stroke-2 opacity-30 group-hover:opacity-60 transition-opacity duration-500" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
        
        {/* Texte du logo avec design moderne */}
        <div className="flex flex-col justify-center items-center space-y-0.5">
          {/* MCN avec effet métallique */}
          <div className="relative">
            <span className="text-4xl sm:text-5xl font-black bg-gradient-to-br from-[#D4AF37] via-[#F4D03F] to-[#C9A93E] bg-clip-text text-transparent leading-none tracking-tighter group-hover:tracking-tight transition-all duration-500 drop-shadow-[0_2px_8px_rgba(212,175,55,0.3)]">
              MCN
            </span>
            {/* Reflet subtil */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-clip-text"></div>
          </div>
          
          {/* Sous-titre premium */}
          <div className="flex items-center space-x-2">
            <div className={`h-[2px] w-4 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent group-hover:w-6 transition-all duration-500`}></div>
            <p className={`text-[10px] sm:text-[11px] ${darkMode ? 'text-gray-300' : 'text-gray-700'} uppercase tracking-[.3em] font-bold leading-none group-hover:tracking-[.4em] transition-all duration-500`}>
              Civilisations
            </p>
            <div className={`h-[2px] w-4 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent group-hover:w-6 transition-all duration-500`}></div>
          </div>
          
          {/* Badge "Noires" minimaliste */}
          <div className="flex justify-center -mt-0.5">
            <span className={`text-[9px] ${darkMode ? 'text-gray-500' : 'text-gray-500'} uppercase tracking-[.5em] font-semibold opacity-60 group-hover:opacity-100 transition-all duration-500`}>
              Noires
            </span>
          </div>
        </div>
      </div>
    </Link>
  );

  return (
    <header className={`${darkMode ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200'} border-b sticky top-0 z-50 transition-colors duration-300`}>
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo MCN Exceptionnel */}
          <LogoMCN />

          {/* Navigation Desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`${darkMode ? 'text-gray-100 hover:text-[#D4AF37]' : 'text-gray-700 hover:text-[#D4AF37]'} transition-colors duration-300 font-medium hover:scale-105`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* Language selector */}
            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className={`flex items-center space-x-2 px-2 py-1 rounded ${darkMode ? 'text-gray-100 hover:text-[#D4AF37] hover:bg-gray-700' : 'text-gray-700 hover:text-[#D4AF37] hover:bg-gray-100'} transition-colors duration-300`}
                aria-label="Changer de langue"
                type="button"
              >
                <Globe size={20} />
                <span className="text-sm uppercase font-semibold">{i18n.language}</span>
              </button>

              {showLangMenu && (
                <div className={`absolute right-0 mt-3 w-40 ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'} border rounded-lg overflow-hidden shadow-xl transition-all duration-300 z-50`}>
                  {availableLanguages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code as 'fr' | 'en' | 'wo')}
                      className={`w-full px-4 py-2 text-left ${darkMode ? 'text-gray-100 hover:bg-[#D4AF37] hover:text-black' : 'text-gray-700 hover:bg-[#D4AF37] hover:text-white'} transition-colors duration-300 text-sm flex items-center space-x-2 ${i18n.language === lang.code ? 'bg-[#D4AF37]/20 font-semibold' : ''}`}
                      type="button"
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-full ${darkMode ? 'text-gray-100 hover:text-[#D4AF37] hover:bg-gray-700' : 'text-gray-700 hover:text-[#D4AF37] hover:bg-gray-100'} transition-colors duration-300`}
              aria-label={darkMode ? 'Mode clair' : 'Mode sombre'}
              type="button"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* User Dropdown (Gère Connexion/Compte/Déconnexion) */}
            <UserDropdown 
                darkMode={darkMode} 
                authUser={authUser} 
                handleLogout={handleLogout} 
                navigate={navigate} 
            />
          </div>

          {/* Mobile menu button */}
          <button
            className={`md:hidden p-2 rounded-full ${darkMode ? 'text-gray-100 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'} transition-colors duration-300`}
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            aria-label="Menu"
            type="button"
          >
            {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {showMobileMenu && (
          <nav className={`md:hidden ${darkMode ? 'border-gray-600' : 'border-gray-200'} border-t py-4 transition-all duration-300`}>
            <div className="flex flex-col space-y-3 px-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-3 rounded-lg transition-all duration-300 font-medium ${darkMode ? 'text-gray-100 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'} hover:shadow-md`}
                  onClick={() => setShowMobileMenu(false)}
                >
                  {link.label}
                </Link>
              ))}

              {authUser?.isAdmin && ( // Ajouter le lien Admin ici pour mobile si l'utilisateur est admin
                <Link
                  to="/admin"
                  className={`px-4 py-3 rounded-lg transition-all duration-300 font-medium ${darkMode ? 'text-gray-100 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'} hover:shadow-md`}
                  onClick={() => setShowMobileMenu(false)}
                >
                  Dashboard Admin
                </Link>
              )}

              <div className={`flex items-center justify-between px-4 py-3 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
                <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'} `}>Langue</span>
                <select
                  value={i18n.language}
                  onChange={(e) => handleLanguageChange(e.target.value as 'fr' | 'en' | 'wo')}
                  className={`px-3 py-1 rounded font-medium ${darkMode ? 'bg-gray-700 text-gray-100 border-gray-600' : 'bg-gray-100 text-black border-gray-300'} border transition-all duration-300`}
                >
                  {availableLanguages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={toggleDarkMode}
                className={`flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-300 font-medium ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} hover:shadow-md`}
                type="button"
              >
                <span className={`${darkMode ? 'text-gray-100' : 'text-gray-700'}`}>{darkMode ? 'Mode clair' : 'Mode sombre'}</span>
                {darkMode ? <Sun size={20} className="text-[#D4AF37]" /> : <Moon size={20} className="text-[#D4AF37]" />}
              </button>

              <div className="pt-2">
                {!authUser ? (
                  <Link
                    to="/auth"
                    className="px-4 py-3 bg-[#D4AF37] text-black font-semibold rounded-lg hover:bg-yellow-500 transition-all duration-300 text-center w-full block hover:shadow-lg"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Connexion
                  </Link>
                ) : (
                  <div className="flex flex-col space-y-3">
                    <Link
                      to="/account"
                      className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-lg transition-all duration-300 font-medium ${darkMode ? 'bg-gray-700 text-gray-100 hover:bg-gray-600' : 'bg-gray-100 text-black hover:bg-gray-200'} hover:shadow-md`}
                      onClick={() => setShowMobileMenu(false)}
                    >
                      <User size={18} />
                      <span>Mon Compte</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center justify-center space-x-2 px-4 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-500 transition-all duration-300 w-full"
                      type="button"
                    >
                      <User size={18} />
                      <span>Se déconnecter</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};