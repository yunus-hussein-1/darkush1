// ============================================================
// الفوتر — Footer.jsx
// ذيل الصفحة الغامق: الشعار + حقوق الموقع
// ============================================================
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { Waves } from "lucide-react";

export const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="section-dark" data-testid="footer">
      <div className="container-x py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 font-head text-2xl font-extrabold">
          <Waves size={28} style={{ color: "var(--color-accent)" }} />
          <span>{t("brand")} — {t("footer_tag")}</span>
        </Link>
        <p className="text-sm opacity-70" data-testid="footer-rights">
          {t("footer_rights")} © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
};
