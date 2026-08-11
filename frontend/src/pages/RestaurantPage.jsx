// ============================================================
// صفحة المطعم — RestaurantPage.jsx
// تفاصيل المطعم + فورم حجز الطاولة (الاسم، الهاتف، عدد الأشخاص، التاريخ، الوقت)
// الحجز بينرسل للسيرفر وبيوصل فوراً للوحة المطعم مع صوت تنبيه
// ============================================================
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { fetchRestaurant, createReservation } from "../lib/api";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { toast } from "sonner";
import { Clock, Phone, Users, CheckCircle2, ArrowRight, ArrowLeft, RefreshCw } from "lucide-react";

// أوقات الحجز المتاحة (من 12 الضهر لـ 11 بالليل) — لازم تطابق السيرفر
const TIMES = ["12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"];

export default function RestaurantPage() {
  const { slug } = useParams();
  const { t, lang } = useLanguage();
  const [rest, setRest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null); // الحجز الناجح

  // بيانات الفورم
  const [form, setForm] = useState({
    name: "",
    phone: "",
    guests: 2,
    date: "",
    time: "19:00",
    notes: "",
  });

  // جلب بيانات المطعم
  const load = () => {
    setLoading(true);
    setError(false);
    fetchRestaurant(slug)
      .then(setRest)
      .catch(() => {
        setRest(null);
        setError(true);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  // تحديث حقل بالفورم
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // إرسال الحجز للسيرفر
  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await createReservation({
        ...form,
        guests: Number(form.guests),
        restaurant_slug: slug,
      });
      setDone(res);
      toast.success(t("book_success_t"));
    } catch {
      toast.error(t("book_error"));
    } finally {
      setSending(false);
    }
  };

  const Arrow = lang === "ar" ? ArrowRight : ArrowLeft;

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="state-box" data-testid="restaurant-loading">
          <div className="skeleton h-8 w-48" />
          <div className="skeleton h-40 w-full max-w-xl" />
        </div>
      </div>
    );
  }

  if (error || !rest) {
    return (
      <div>
        <Navbar />
        <div className="state-box" data-testid="restaurant-error">
          <p style={{ color: "var(--color-text-muted)" }}>{t("load_error")}</p>
          <button type="button" className="btn-accent" onClick={load} data-testid="restaurant-retry">
            <RefreshCw size={16} /> {t("retry")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--color-bg)" }}>
      <Navbar />

      {/* صورة المطعم الرئيسية — كاملة العرض */}
      <section className="relative h-[46vh] min-h-[320px] mt-16">
        <img src={rest.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.55))" }} />
        <div className="container-x relative z-10 h-full flex flex-col justify-end pb-10">
          <Link
            to="/#restaurants"
            data-testid="back-to-restaurants"
            className="text-white/80 text-sm font-semibold mb-3 inline-flex items-center gap-1.5 hover:text-white"
          >
            <Arrow size={15} /> {t("book_back")}
          </Link>
          <h1 className="font-head text-4xl md:text-5xl font-black text-white text-shadow-hero" data-testid="restaurant-name">
            {lang === "ar" ? rest.name_ar : rest.name_en}
          </h1>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x grid lg:grid-cols-5 gap-12">
          {/* ---- عمود التفاصيل ---- */}
          <div className="lg:col-span-3">
            <p className="leading-loose text-lg mb-8" style={{ color: "var(--color-text-muted)" }} data-testid="restaurant-desc">
              {lang === "ar" ? rest.desc_ar : rest.desc_en}
            </p>

            <h3 className="font-head font-extrabold text-xl mb-3" style={{ color: "var(--color-primary)" }}>
              {t("book_specialties")}
            </h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {(lang === "ar" ? rest.specialties_ar : rest.specialties_en)?.map((s) => (
                <span key={s} className="chip">{s}</span>
              ))}
            </div>

            <div className="flex flex-col gap-3 text-sm font-semibold">
              <span className="flex items-center gap-2">
                <Clock size={17} style={{ color: "var(--color-accent)" }} />
                {t("book_hours")}: {lang === "ar" ? rest.hours_ar : rest.hours_en}
              </span>
              <span className="flex items-center gap-2">
                <Phone size={17} style={{ color: "var(--color-accent)" }} />
                {t("book_phone_label")}: <span dir="ltr">{rest.phone}</span>
              </span>
            </div>
          </div>

          {/* ---- عمود فورم الحجز ---- */}
          <div className="lg:col-span-2">
            <div className="booking-panel sticky top-24" data-testid="booking-card">
              {done ? (
                /* بطاقة نجاح الحجز */
                <div className="text-center py-6" data-testid="booking-success">
                  <CheckCircle2 size={56} className="mx-auto mb-4" style={{ color: "var(--color-confirmed)" }} />
                  <h3 className="font-head text-2xl font-black mb-2" style={{ color: "var(--color-primary)" }}>
                    {t("book_success_t")}
                  </h3>
                  <p className="text-sm mb-6" style={{ color: "var(--color-text-muted)" }}>
                    {t("book_success_m")}
                  </p>
                  <div className="rounded-2xl p-5 text-start text-sm space-y-2" style={{ background: "var(--color-surface)" }}>
                    <p>
                      <b>{t("dash_th_name")}:</b> {done.name}
                    </p>
                    <p className="flex items-center gap-1">
                      <Users size={14} /> {done.guests}
                    </p>
                    <p>
                      <b>{t("dash_th_date")}:</b> {done.date} — {done.time}
                    </p>
                  </div>
                </div>
              ) : (
                /* فورم الحجز */
                <>
                  <h2 className="font-head text-2xl font-black mb-1" style={{ color: "var(--color-primary)" }}>
                    {t("book_title")}
                  </h2>
                  <p className="text-xs mb-6" style={{ color: "var(--color-text-muted)" }}>
                    {t("book_sub")}
                  </p>
                  <form onSubmit={submit} className="space-y-4" data-testid="booking-form">
                    <div>
                      <label className="block text-sm font-bold mb-1.5">{t("book_name")}</label>
                      <input
                        required
                        minLength={2}
                        className="field"
                        data-testid="booking-name-input"
                        placeholder={t("book_name_ph")}
                        value={form.name}
                        onChange={set("name")}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-1.5">{t("book_phone")}</label>
                      <input
                        required
                        className="field"
                        data-testid="booking-phone-input"
                        dir="ltr"
                        placeholder={t("book_phone_ph")}
                        value={form.phone}
                        onChange={set("phone")}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-bold mb-1.5">{t("book_guests")}</label>
                        <input
                          required
                          type="number"
                          min="1"
                          max="100"
                          className="field"
                          data-testid="booking-guests-input"
                          value={form.guests}
                          onChange={set("guests")}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-1.5">{t("book_time")}</label>
                        <select
                          className="field"
                          data-testid="booking-time-select"
                          value={form.time}
                          onChange={set("time")}
                        >
                          {TIMES.map((tm) => (
                            <option key={tm} value={tm}>
                              {tm}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-1.5">{t("book_date")}</label>
                      <input
                        required
                        type="date"
                        className="field"
                        data-testid="booking-date-input"
                        min={new Date().toISOString().slice(0, 10)}
                        value={form.date}
                        onChange={set("date")}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-1.5">{t("book_notes")}</label>
                      <textarea
                        rows="2"
                        className="field"
                        data-testid="booking-notes-input"
                        placeholder={t("book_notes_ph")}
                        value={form.notes}
                        onChange={set("notes")}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-accent w-full"
                      data-testid="booking-submit-btn"
                    >
                      {sending ? t("book_sending") : t("book_submit")}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
