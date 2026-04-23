import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { translationsAPI } from "@/services/api";

type Language = "en" | "hi" | "mr";

interface Translations {
  [key: string]: string;
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  translations: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const fallbackTranslations: Translations = {
  app_name: "AgriAssist",
  tagline: "Smart Farming Platform",
  nav_home: "Home",
  nav_disease: "Disease Detection",
  nav_products: "Products",
  nav_education: "Education",
  nav_chatbot: "Chatbot",
  nav_crop: "Crop Guide",
  nav_dashboard: "Dashboard",
  nav_cart: "Cart",
  nav_profile: "Profile",
  nav_login: "Login",
  nav_logout: "Logout",
  common_loading: "Loading...",
  common_error: "Something went wrong",
  lang_en: "English",
  lang_hi: "हिन्दी",
  lang_mr: "मराठी",
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(
    () => (localStorage.getItem("agri_lang") as Language) || "en"
  );
  const [translations, setTranslations] = useState<Translations>(fallbackTranslations);

  const loadTranslations = useCallback(async (lang: Language) => {
    try {
      const res = await translationsAPI.get(lang);
      setTranslations({ ...fallbackTranslations, ...res.data });
    } catch {
      // Use fallback translations
      setTranslations(fallbackTranslations);
    }
  }, []);

  useEffect(() => {
    loadTranslations(language);
  }, [language, loadTranslations]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("agri_lang", lang);
  };

  const t = (key: string): string => {
    return translations[key] || fallbackTranslations[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, translations }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
