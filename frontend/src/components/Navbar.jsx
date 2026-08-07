// ============================================================
// شريط التنقل — Navbar.jsx
// هيدر زجاجي ثابت أعلى الصفحة مع زر تبديل اللغة (عربي/EN)
// ============================================================
import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { Waves, Menu, X, Globe } from "lucide-react";

export const Navbar = () => {
  const { t, lang, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false); // حالة قائمة الجوال

  // روابط أقسام الصفحة الرئيسية
  const links = [
    { href: "/#about", label: t("nav_about"), id: "nav-about" },
    { href: "/#restaurants", label: t("nav_restaurants"), id: "nav-restaurants" },
    { href: "/#videos", label: t("nav_videos"), id: "nav-videos" },
    { href: "/#map", label: t("nav_map"), id: "nav-map" },
  ];

  return (
    <header className="glass fixed top-0 inset-x-0 z-50">
      <div className="container-x flex items-center justify-between h-16">
        {/* الشعار */}
        <Link to="/" data-testid="nav-logo" className="flex items-center gap-2 font-head text-xl font-extrabold" style={{ color: "var(--color-primary)" }}>
          <Waves size={26} strokeWidth={2.4} />
          <span>{t("brand")}</span>
        </Link>

        {/* روابط سطح المكتب */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
          {links.map((l) => (
            <a key={l.id} href={l.href} data-testid={l.id} className="hover:opacity-70 transition-opacity">
              {l.label}
            </a>
          ))}
          <Link to="/links" data-testid="nav-links-page" className="hover:opacity-70 transition-opacity">
            {t("nav_links")}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {/* زر تبديل اللغة */}
          <button
            onClick={toggleLang}
            data-testid="lang-toggle-btn"
            className="flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-bold transition-colors hover:bg-black/5"
            style={{ borderColor: "var(--color-border)", color: "var(--color-primary)" }}
          >
            <Globe size={16} />
            {lang === "ar" ? "EN" : "عربي"}
          </button>

          {/* زر قائمة الجوال */}
          <button
            className="md:hidden p-2"
            onClick={() => setOpen(!open)}
            data-testid="mobile-menu-btn"
            aria-label="menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* قائمة الجوال المنسدلة */}
      {open && (
        <nav data-testid="mobile-menu" className="md:hidden border-t flex flex-col px-6 py-4 gap-4 text-sm font-semibold" style={{ borderColor: "var(--color-border)", background: "var(--color-bg)" }}>
          {links.map((l) => (
            <a key={l.id} href={l.href} data-testid={`mobile-${l.id}`} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <Link to="/links" data-testid="mobile-nav-links-page" onClick={() => setOpen(false)}>
            {t("nav_links")}
          </Link>
        </nav>
      )}
    </header>
  );
};
