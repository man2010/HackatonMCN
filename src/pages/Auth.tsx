// src/pages/Auth.tsx
import AuthForm from "../components/AuthForm";
import { useTheme } from "../contexts/ThemeContext";
// 1. Importer useNavigate
import { useNavigate } from "react-router-dom"; 

export const Auth = () => {
  const { darkMode } = useTheme();
  // 2. Initialiser la fonction de navigation SPA
  const navigate = useNavigate();
  
  // 3. Définir la fonction de succès qui naviguera sans rechargement
  const handleAuthSuccess = (path: string) => {
    // path sera '/account' ou '/admin'
    navigate(path); 
  };
  
  return (
    <div className={`min-h-screen flex items-center justify-center ${darkMode ? "bg-gray-800" : "bg-white"}`}>
      {/* Passer la nouvelle fonction de succès à AuthForm */}
       <AuthForm onSuccess={handleAuthSuccess} />
    </div>
  );
};