// ============================================================
// صفحة روابط المطاعم — LinksPage.jsx
// لصاحب الموقع: بيعرض رابط اللوحة الخاص بكل مطعم مع زر نسخ.
// كل مطعم بيبعت إلك رابطه وبيفتحه عنده حتى توصله الحجوزات والصوت.
// ============================================================
import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { fetchAdminLinks } from "../lib/api";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { toast } from "sonner";
import { Copy, ExternalLink } from "lucide-react";

export default function LinksPage() {
  const { t, lang } = useLanguage();
  const [links, setLinks] = useState([]);

  useEffect(() => {
    fetchAdminLinks().then(setLinks).catch(() => {});
  }, []);

  // نسخ رابط اللوحة للحافظة
  const copy = (url) => {
    navigator.clipboard.writeText(url);
    toast.success(t("links_copied"));
  };

  return (
    <div style={{ background: "var(--color-bg)" }}>
      <Navbar />
      <main className="container-x pt-28 pb-20 min-h-screen" data-testid="links-page">
        <h1 className="font-head text-4xl font-black mb-2" style={{ color: "var(--color-primary)" }}>{t("links_title")}</h1>
        <div className="title-line mb-5" />
        <p className="mb-10 max-w-xl leading-relaxed" style={{ color: "var(--color-text-muted)" }}>{t("links_sub")}</p>

        <div className="grid gap-4">
          {links.map((r) => {
            const url = `${window.location.origin}/dashboard/${r.slug}?key=${r.key}`;
            return (
              <div key={r.slug} className="bg-white rounded-2xl border p-6 flex flex-wrap items-center justify-between gap-4" style={{ borderColor: "var(--color-border)" }} data-testid={`link-card-${r.slug}`}>
                <div className="min-w-0">
                  <h3 className="font-head font-extrabold text-lg mb-1">{lang === "ar" ? r.name_ar : r.name_en}</h3>
                  <p className="text-xs truncate max-w-md" dir="ltr" style={{ color: "var(--color-text-muted)" }}>{url}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => copy(url)} data-testid={`copy-link-${r.slug}`} className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold border transition-colors hover:bg-black/5" style={{ borderColor: "var(--color-border)", color: "var(--color-primary)" }}>
                    <Copy size={15} /> {t("links_copy")}
                  </button>
                  <a href={url} target="_blank" rel="noreferrer" data-testid={`open-link-${r.slug}`} className="btn-accent !py-2 !px-4 text-sm">
                    <ExternalLink size={15} /> {t("links_open")}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
