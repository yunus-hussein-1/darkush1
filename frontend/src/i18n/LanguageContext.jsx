// ============================================================
// سياق اللغة — LanguageContext.jsx
// مسؤول عن تبديل اللغة (عربي/إنجليزي) وتغيير اتجاه الصفحة
// RTL للعربي و LTR للإنجليزي، مع حفظ الاختيار بالمتصفح
// ============================================================
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { translations } from "./translations";

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  // اللغة الافتراضية عربي — وإذا المستخدم اختار قبل منجيب اختياره
  const [lang, setLang] = useState(() => localStorage.getItem("dk-lang") || "ar");

  // كل ما تتغير اللغة: نغيّر اتجاه الصفحة ولغة الـ HTML ونحفظ الاختيار
  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    localStorage.setItem("dk-lang", lang);
  }, [lang]);

  // دالة التبديل بين اللغتين
  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  }, []);

  // دالة الترجمة: بتاخد المفتاح وبترجع النص باللغة الحالية
  const t = useCallback((key) => translations[lang][key] || key, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// هوك مختصر للاستخدام بأي مكون: const { t, lang, toggleLang } = useLanguage();
export const useLanguage = () => useContext(LanguageContext);
