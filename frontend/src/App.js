// ============================================================
// الملف الرئيسي — App.js
// بيجمع كل الصفحات وبيحدد المسارات (Routes):
//   /                  الصفحة الرئيسية
//   /restaurant/:slug  صفحة المطعم + الحجز
//   /dashboard/:slug   لوحة حجوزات المطعم (?key=...)
//   /links             روابط لوحات المطاعم (لصاحب الموقع)
// ============================================================
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { LanguageProvider } from "./i18n/LanguageContext";
import HomePage from "./pages/HomePage";
import RestaurantPage from "./pages/RestaurantPage";
import DashboardPage from "./pages/DashboardPage";
import LinksPage from "./pages/LinksPage";

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        {/* تنبيهات منبثقة (نجاح الحجز / حجز جديد باللوحة) */}
        <Toaster position="top-center" richColors />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/restaurant/:slug" element={<RestaurantPage />} />
          <Route path="/dashboard/:slug" element={<DashboardPage />} />
          <Route path="/links" element={<LinksPage />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
