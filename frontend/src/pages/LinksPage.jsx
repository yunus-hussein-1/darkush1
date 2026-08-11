// ============================================================
// صفحة روابط المطاعم — LinksPage.jsx
// لصاحب الموقع فقط: لازم يدخل مفتاح المالك أولاً.
// بعد الدخول بتعرض رابط اللوحة الخاص بكل مطعم مع زر نسخ.
// ============================================================
import { useState, useEffect, useCallback } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { fetchAdminLinks } from "../lib/api";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { toast } from "sonner";
import { Copy, ExternalLink, Lock, LogOut } from "lucide-react";

const OWNER_STORAGE_KEY = "dk-owner-key";

export default function LinksPage() {
  const { t, lang } = useLanguage();
  const [ownerKey, setOwnerKey] = useState(() => sessionStorage.getItem(OWNER_STORAGE_KEY) || "");
  const [inputKey, setInputKey] = useState("");
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [authed, setAuthed] = useState(false);

  // محاولة الدخول بمفتاح المالك
  const unlock = useCallback(async (key, silent = false) => {
    const trimmed = (key || "").trim();
    if (!trimmed) return;
    setLoading(true);
    try {
      const data = await fetchAdminLinks(trimmed);
      setLinks(data);
      setOwnerKey(trimmed);
      sessionStorage.setItem(OWNER_STORAGE_KEY, trimmed);
      setAuthed(true);
      if (!silent) toast.success(t("links_unlocked"));
    } catch {
      setAuthed(false);
      setLinks([]);
      sessionStorage.removeItem(OWNER_STORAGE_KEY);
      if (!silent) toast.error(t("links_bad_key"));
    } finally {
      setLoading(false);
    }
  }, [t]);

  // إذا في مفتاح محفوظ بالجلسة — جرّب تلقائياً مرة وحدة
  useEffect(() => {
    if (ownerKey) {
      unlock(ownerKey, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // نسخ رابط اللوحة للحافظة
  const copy = (url) => {
    navigator.clipboard.writeText(url);
    toast.success(t("links_copied"));
  };

  const logout = () => {
    sessionStorage.removeItem(OWNER_STORAGE_KEY);
    setOwnerKey("");
    setInputKey("");
    setLinks([]);
    setAuthed(false);
  };

  return (
    <div style={{ background: "var(--color-bg)" }}>
      <Navbar />
      <main className="container-x pt-28 pb-20 min-h-screen" data-testid="links-page">
        <h1 className="font-head text-4xl font-black mb-2" style={{ color: "var(--color-primary)" }}>
          {t("links_title")}
        </h1>
        <div className="title-line mb-5" />
        <p className="mb-10 max-w-xl leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
          {t("links_sub")}
        </p>

        {!authed ? (
          /* فورم إدخال مفتاح المالك */
          <form
            className="booking-panel max-w-md"
            data-testid="owner-gate"
            onSubmit={(e) => {
              e.preventDefault();
              unlock(inputKey);
            }}
          >
            <div className="flex items-center gap-2 mb-4" style={{ color: "var(--color-primary)" }}>
              <Lock size={20} />
              <h2 className="font-head text-xl font-extrabold">{t("links_gate_title")}</h2>
            </div>
            <p className="text-sm mb-5" style={{ color: "var(--color-text-muted)" }}>
              {t("links_gate_sub")}
            </p>
            <label className="block text-sm font-bold mb-1.5">{t("links_gate_label")}</label>
            <input
              type="password"
              className="field mb-4"
              data-testid="owner-key-input"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              placeholder={t("links_gate_ph")}
              required
            />
            <button type="submit" className="btn-accent w-full" disabled={loading} data-testid="owner-unlock-btn">
              {loading ? t("book_sending") : t("links_unlock")}
            </button>
          </form>
        ) : (
          <>
            <div className="flex justify-end mb-6">
              <button
                type="button"
                onClick={logout}
                className="flex items-center gap-1.5 text-sm font-bold"
                style={{ color: "var(--color-text-muted)" }}
                data-testid="owner-logout-btn"
              >
                <LogOut size={15} /> {t("links_logout")}
              </button>
            </div>
            <div className="grid gap-4">
              {links.map((r) => {
                const url = `${window.location.origin}/dashboard/${r.slug}?key=${r.key}`;
                return (
                  <div
                    key={r.slug}
                    className="bg-white border p-6 flex flex-wrap items-center justify-between gap-4"
                    style={{ borderColor: "var(--color-border)", borderRadius: "1rem" }}
                    data-testid={`link-card-${r.slug}`}
                  >
                    <div className="min-w-0">
                      <h3 className="font-head font-extrabold text-lg mb-1">
                        {lang === "ar" ? r.name_ar : r.name_en}
                      </h3>
                      <p className="text-xs truncate max-w-md" dir="ltr" style={{ color: "var(--color-text-muted)" }}>
                        {url}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => copy(url)}
                        data-testid={`copy-link-${r.slug}`}
                        className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold border transition-colors hover:bg-black/5"
                        style={{ borderColor: "var(--color-border)", color: "var(--color-primary)" }}
                      >
                        <Copy size={15} /> {t("links_copy")}
                      </button>
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        data-testid={`open-link-${r.slug}`}
                        className="btn-accent !py-2 !px-4 text-sm"
                      >
                        <ExternalLink size={15} /> {t("links_open")}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
