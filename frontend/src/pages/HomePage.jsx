// ============================================================
// الصفحة الرئيسية — HomePage.jsx
// الأقسام: هيرو فيديو / عن دركوش / المميزات / المطاعم / فيديو يوتيوب / خريطة
// كل قسم إلو هدف واحد: تعريف → مميزات → حجز → مشاهدة → موقع
// ============================================================
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { fetchRestaurants } from "../lib/api";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import {
  Mountain, Droplets, Camera, Heart, UtensilsCrossed, TreePine,
  MapPin, ArrowLeft, ArrowRight, Youtube, RefreshCw,
} from "lucide-react";

// صورة احتياطية للهيرو إذا الفيديو ما اشتغل
const HERO_POSTER =
  "https://images.unsplash.com/photo-1666008491587-803f34885df4?crop=entropy&cs=srgb&fm=jpg&q=85";

// أيقونات قسم المميزات بالترتيب نفسه تبع الترجمات
const FEATURE_ICONS = [TreePine, Mountain, Droplets, Camera, Heart, UtensilsCrossed];

export default function HomePage() {
  const { t, lang } = useLanguage();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // جلب المطاعم من السيرفر عند فتح الصفحة
  const loadRestaurants = () => {
    setLoading(true);
    setError(false);
    fetchRestaurants()
      .then((data) => setRestaurants(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadRestaurants();
  }, []);

  // سهم الاتجاه حسب اللغة (عربي: يسار / إنجليزي: يمين)
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <div>
      <Navbar />

      {/* ============ قسم الهيرو: فيديو بملء الشاشة + اسم العلامة كبطل ============ */}
      <section className="hero-section relative min-h-[92vh] flex items-end" data-testid="hero-section">
        {/* فيديو دركوش مع مصدرين (webm ثم mp4) لأوسع توافق متصفحات */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          poster={HERO_POSTER}
          autoPlay
          loop
          muted
          playsInline
          data-testid="hero-video"
        >
          <source src="/assets/hero.webm" type="video/webm" />
          <source src="/assets/hero.mp4" type="video/mp4" />
        </video>
        {/* طبقة تعتيم جوية حتى يوضح النص */}
        <div className="hero-overlay" />

        <div className="container-x relative z-10 pb-20 pt-40">
          {/* اسم العلامة — أكبر عنصر بصري بالهيرو */}
          <p
            className="brand-hero fade-up text-shadow-hero"
            style={{ fontSize: "7rem", animationDelay: "0.05s" }}
            data-testid="hero-brand"
          >
            {t("brand")}
          </p>
          <h1
            className="hero-title fade-up font-head font-bold text-white/95 text-shadow-hero max-w-2xl mt-3"
            style={{ fontSize: "1.85rem", lineHeight: 1.35, animationDelay: "0.22s" }}
            data-testid="hero-title"
          >
            {t("hero_title")}
          </h1>
          <p
            className="hero-sub fade-up text-white/85 text-shadow-hero text-lg mt-4 max-w-xl leading-relaxed"
            style={{ animationDelay: "0.4s" }}
          >
            {t("hero_sub")}
          </p>
          <div className="hero-cta fade-up flex gap-4 mt-9" style={{ animationDelay: "0.55s" }}>
            <a href="#restaurants" className="btn-accent" data-testid="hero-book-btn">
              {t("hero_cta_book")} <Arrow size={18} />
            </a>
            <a href="#about" className="btn-outline" data-testid="hero-explore-btn">
              {t("hero_cta_explore")}
            </a>
          </div>
        </div>
      </section>

      {/* ============ قسم عن دركوش ============ */}
      <section id="about" className="section-pad py-24" data-testid="about-section">
        <div className="container-x grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-sm font-bold mb-2" style={{ color: "var(--color-accent)" }}>{t("about_kicker")}</p>
            <h2 className="font-head text-4xl font-black mb-2" style={{ color: "var(--color-primary)" }}>{t("about_title")}</h2>
            <div className="title-line mb-7" />
            <p className="leading-loose mb-4" style={{ color: "var(--color-text-muted)" }}>{t("about_p1")}</p>
            <p className="leading-loose" style={{ color: "var(--color-text-muted)" }}>{t("about_p2")}</p>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1605270160644-d52c6515c141?crop=entropy&cs=srgb&fm=jpg&q=85"
              alt="Darkoush nature"
              className="w-full h-[420px] object-cover"
              loading="lazy"
            />
            {/* إطار زخرفي خفيف يعطي عمق بدون بطاقة */}
            <div
              className="absolute -inset-3 -z-10"
              style={{ border: "1px solid var(--color-border)", transform: "translate(10px, 10px)" }}
            />
          </div>
        </div>
      </section>

      {/* ============ قسم المميزات (بدون بطاقات ثقيلة) ============ */}
      <section className="section-pad py-24 features-atmosphere" data-testid="features-section">
        <div className="container-x">
          <h2 className="font-head text-4xl font-black mb-2" style={{ color: "var(--color-primary)" }}>{t("feat_title")}</h2>
          <div className="title-line mb-12" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-2">
            {FEATURE_ICONS.map((Icon, i) => (
              <div key={i} className="feature-item" data-testid={`feature-card-${i}`}>
                <Icon size={28} className="mb-3" style={{ color: "var(--color-secondary)" }} />
                <h3 className="font-head text-xl font-extrabold mb-2">{t(`feat_${i + 1}_t`)}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-muted)" }}>{t(`feat_${i + 1}_d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ قسم المطاعم ============ */}
      <section id="restaurants" className="section-pad py-24" data-testid="restaurants-section">
        <div className="container-x">
          <p className="text-sm font-bold mb-2" style={{ color: "var(--color-accent)" }}>{t("rest_kicker")}</p>
          <h2 className="font-head text-4xl font-black mb-2" style={{ color: "var(--color-primary)" }}>{t("rest_title")}</h2>
          <div className="title-line mb-5" />
          <p className="mb-12 max-w-2xl leading-relaxed" style={{ color: "var(--color-text-muted)" }}>{t("rest_sub")}</p>

          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="restaurants-loading">
              {[1, 2, 3].map((n) => (
                <div key={n} className="skeleton h-80" />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="state-box" data-testid="restaurants-error">
              <p style={{ color: "var(--color-text-muted)" }}>{t("load_error")}</p>
              <button type="button" className="btn-accent" onClick={loadRestaurants} data-testid="restaurants-retry">
                <RefreshCw size={16} /> {t("retry")}
              </button>
            </div>
          )}

          {!loading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {restaurants.map((r) => (
                <article key={r.slug} className="rest-card" data-testid={`restaurant-card-${r.slug}`}>
                  <div className="h-56 overflow-hidden">
                    <img src={r.image} alt={lang === "ar" ? r.name_ar : r.name_en} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="p-7">
                    <h3 className="font-head text-xl font-extrabold mb-2">{lang === "ar" ? r.name_ar : r.name_en}</h3>
                    <p className="text-sm leading-relaxed mb-4 line-clamp-3" style={{ color: "var(--color-text-muted)" }}>
                      {lang === "ar" ? r.desc_ar : r.desc_en}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {(lang === "ar" ? r.specialties_ar : r.specialties_en)?.map((s) => (
                        <span key={s} className="chip">{s}</span>
                      ))}
                    </div>
                    <Link
                      to={`/restaurant/${r.slug}`}
                      data-testid={`restaurant-book-${r.slug}`}
                      className="inline-flex items-center gap-2 font-bold text-sm"
                      style={{ color: "var(--color-accent)" }}
                    >
                      {t("rest_card_cta")} <Arrow size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============ قسم الفيديو (يوتيوب) ============ */}
      <section id="videos" className="section-dark section-pad py-24" data-testid="videos-section">
        <div className="container-x grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-2">
            <h2 className="font-head text-4xl font-black mb-2">{t("video_title")}</h2>
            <div className="title-line mb-6" />
            <p className="opacity-80 leading-relaxed mb-7">{t("video_sub")}</p>
            <a
              href="https://www.youtube.com/watch?v=XrQ3wLM987o"
              target="_blank"
              rel="noreferrer"
              className="btn-accent"
              data-testid="youtube-link"
            >
              <Youtube size={18} /> {t("video_watch")}
            </a>
          </div>
          <div className="lg:col-span-3 overflow-hidden shadow-2xl aspect-video border border-white/10">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/XrQ3wLM987o"
              title="Darkoush video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              data-testid="youtube-embed"
            />
          </div>
        </div>
      </section>

      {/* ============ قسم الخريطة ============ */}
      <section id="map" className="section-pad py-24" data-testid="map-section">
        <div className="container-x">
          <div className="flex items-center gap-3 mb-2">
            <MapPin size={26} style={{ color: "var(--color-accent)" }} />
            <h2 className="font-head text-4xl font-black" style={{ color: "var(--color-primary)" }}>{t("map_title")}</h2>
          </div>
          <div className="title-line mb-5" />
          <p className="mb-9" style={{ color: "var(--color-text-muted)" }}>{t("map_sub")}</p>
          <div className="overflow-hidden border shadow-lg" style={{ borderColor: "var(--color-border)" }}>
            <iframe
              title="Darkoush map"
              className="w-full h-[420px]"
              src="https://maps.google.com/maps?q=%D8%AF%D8%B1%D9%83%D9%88%D8%B4%D8%8C%20%D8%A5%D8%AF%D9%84%D8%A8%D8%8C%20%D8%B3%D9%88%D8%B1%D9%8A%D8%A7&t=&z=13&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              data-testid="map-embed"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
