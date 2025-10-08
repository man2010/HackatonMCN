// src/components/AuthForm.tsx
"use client";
import React, { useState, useEffect } from "react";
import { setAuthUser, AuthUser } from "../utils/localStorageHelpers";
import { useTheme } from "../contexts/ThemeContext";
// 1. Importer useNavigate
import { useNavigate } from "react-router-dom"; 

interface AuthFormProps {
  // 2. Mettre à jour la signature pour recevoir le chemin de redirection
  onSuccess?: (path: string) => void;
}
export default function AuthForm({ onSuccess }: AuthFormProps) {
  const { darkMode } = useTheme();
  const navigate = useNavigate(); // 3. Initialiser useNavigate
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [passwordsMatch, setPasswordsMatch] = useState(true);
  useEffect(() => {
    if (!isLogin) {
      setPasswordsMatch(password === confirmPassword);
    }
  }, [password, confirmPassword, isLogin]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Veuillez entrer un email valide");
      return;
    }
    if (password.length < 4) {
      setError("Le mot de passe doit contenir au moins 4 caractères");
      return;
    }
    const isAdmin = email.trim().toLowerCase() === "admin@mcn.sn" && password === "admin";
    const authUser: AuthUser = {
      email,
      name: isAdmin ? "Administrateur" : name || "Utilisateur",
      isAdmin,
      loginDate: new Date().toISOString(),
    };
    setAuthUser(authUser);
    setSuccessMessage(isAdmin ? "Connexion administrateur réussie !" : "Connexion réussie !");

    // Déterminer le chemin de redirection
    const redirectPath = isAdmin ? "/admin" : "/account";

    setTimeout(() => {
      // 4. Appeler onSuccess avec le chemin de redirection au lieu de la redirection en dur
      // Cela permet à Auth.tsx d'utiliser navigate(path) pour la navigation SPA.
      onSuccess?.(redirectPath);
    }, 1000);
  };
  return (
    <div className={`${darkMode ? "bg-gray-700 text-white" : "bg-white text-black"} p-8 rounded-lg shadow-xl w-full max-w-md transition-all duration-300`}>

      <header className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-yellow-400 mb-2">
          {isLogin ? "Connexion" : "Inscription"}
        </h2>
        <p className={`${darkMode ? "text-gray-300" : "text-gray-600"}`}>
          {isLogin
            ? "Connectez-vous à votre compte Light Of Africa"
            : "Créez votre compte Light Of Africa"}
        </p>
      </header>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div className="space-y-1">
            <label htmlFor="name" className="text-sm font-medium block">
              Nom
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`${darkMode ? "bg-gray-600 text-gray-100" : "bg-gray-100 text-black"} w-full px-3 py-2 rounded transition-all duration-300 focus:ring-2 focus:ring-yellow-400`}
            />
          </div>


        )}        
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium block">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`${darkMode ? "bg-gray-600 text-gray-100" : "bg-gray-100 text-black"} w-full px-3 py-2 rounded transition-all duration-300 focus:ring-2 focus:ring-yellow-400`}
            required
          />
        </div>
        
        <div className="space-y-1">
          <label htmlFor="password" className="text-sm font-medium block">
            Mot de passe
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`${darkMode ? "bg-gray-600 text-gray-100" : "bg-gray-100 text-black"} w-full px-3 py-2 rounded transition-all duration-300 focus:ring-2 focus:ring-yellow-400`}
            required
          />
        </div>
        
        {!isLogin && (
          <div className="space-y-1">

            <label htmlFor="confirmPassword" className="text-sm font-medium block">
              Confirmez le mot de passe
            </label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`${darkMode ? "bg-gray-600 text-gray-100" : "bg-gray-100 text-black"} w-full px-3 py-2 rounded transition-all duration-300 focus:ring-2 focus:ring-yellow-400 ${!passwordsMatch ? "border border-red-500" : ""}`}
              required={!isLogin}
            />
            {!passwordsMatch && (
              <p className="text-red-500 text-xs mt-1">
                Les mots de passe ne correspondent pas
              </p>

            )}
          </div>

        )}        {error && 
<p className="p-2 bg-red-100 text-red-600 rounded-md text-sm">{error}</p>

}
        {successMessage && (
          <p className="p-2 bg-green-100 text-green-600 rounded-md text-sm">{successMessage}</p>


        )}        
        <button
          type="submit"
          className="w-full bg-yellow-500 text-white py-2 rounded-md hover:bg-yellow-600 transition-colors duration-300 font-semibold"
        >
          {isLogin ? "Se connecter" : "S'inscrire"}
        </button>
      </form>
      
      <div className="mt-4 text-center text-sm">
        <button
          type="button"
          onClick={() => {
            setIsLogin(!isLogin);
            setError("");
            setSuccessMessage("");
          }}
          className="hover:underline transition-all duration-300"
        >
          {isLogin
            ? "Pas encore de compte ? S'inscrire"
            : "Déjà un compte ? Se connecter"}
        </button>
      </div>

    </div>

  );
}