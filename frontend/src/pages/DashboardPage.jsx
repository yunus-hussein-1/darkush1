// ============================================================
// لوحة المطعم — DashboardPage.jsx
// الرابط: /dashboard/:slug?key=المفتاح_السري
// بتعرض حجوزات المطعم لحظياً (تحديث كل 5 ثواني) وبيطلع صوت
// تنبيه وقت يوصل حجز جديد. الصوت بينفعّل من زر (سياسة المتصفح).
// ============================================================
import { useEffect, useRef, useState, useCallback } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { fetchReservations, updateReservationStatus } from "../lib/api";
import { playReservationSound, unlockAudio } from "../lib/sound";
import { toast } from "sonner";
import {
  Volume2, VolumeX, RefreshCw, CalendarDays, Hourglass, CheckCircle2, ListTodo,
} from "lucide-react";

export default function DashboardPage() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const key = params.get("key") || ""; // المفتاح السري من الرابط
  const { t, lang } = useLanguage();

  const [data, setData] = useState(null); // { restaurant, reservations }
  const [error, setError] = useState(false); // مفتاح خاطئ أو فشل دائم
  const [soundOn, setSoundOn] = useState(false);
  const [newIds, setNewIds] = useState([]); // الحجوزات الجديدة (للتمييز البصري)
  const seenRef = useRef(null); // معرّفات الحجوزات المشاهدة
  const failCountRef = useRef(0); // عدد فشل التحديث المتتالي
  const soundOnRef = useRef(false); // نسخة حديثة من حالة الصوت داخل الـ poll

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  // جلب الحجوزات من السيرفر
  // initial=true بأول تحميل حتى ما يطلع صوت على الحجوزات القديمة
  const load = useCallback(async (initial = false) => {
    try {
      const res = await fetchReservations(slug, key);
      failCountRef.current = 0;
      setError(false);
      const ids = res.reservations.map((r) => r.id);
      if (initial) {
        seenRef.current = new Set(ids); // سجّل الموجود بدون صوت
      } else if (seenRef.current) {
        // طلّع الحجوزات الجديدة يلي ما شفناها قبل
        const fresh = res.reservations.filter((r) => !seenRef.current.has(r.id));
        if (fresh.length > 0) {
          if (soundOnRef.current) playReservationSound(); // صوت التنبيه
          toast.success(`${t("dash_new")} ${t("dash_new_msg")}: ${fresh[0].name}`);
          setNewIds(fresh.map((r) => r.id));
          // شيل التمييز بعد 10 ثواني
          setTimeout(() => setNewIds([]), 10000);
        }
        seenRef.current = new Set(ids);
      }
      setData(res);
    } catch {
      // ما منحوّل الشاشة لخطأ دائم على أول فشل شبكة مؤقت
      failCountRef.current += 1;
      if (initial || failCountRef.current >= 3) {
        setError(true);
      }
    }
  }, [slug, key, t]);

  // أول تحميل + تحديث تلقائي كل 5 ثواني
  useEffect(() => {
    load(true);
    const timer = setInterval(() => load(false), 5000);
    return () => clearInterval(timer);
  }, [load]);

  // زر تفعيل الصوت (لازم ضغطة مستخدم حتى المتصفح يسمح بالصوت)
  const enableSound = () => {
    unlockAudio();
    playReservationSound(); // تجربة فورية حتى يسمع المطعم النغمة
    setSoundOn(true);
  };

  // تأكيد أو إلغاء حجز
  const setStatus = async (id, status) => {
    try {
      await updateReservationStatus(id, status, key);
      await load(false);
    } catch {
      toast.error(t("dash_action_error"));
    }
  };

  if (error && !data) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 text-center" data-testid="dashboard-error">
        <div>
          <p className="font-bold text-lg mb-4" style={{ color: "var(--color-cancelled)" }}>
            {t("dash_bad_key")}
          </p>
          <button type="button" className="btn-accent" onClick={() => load(true)} data-testid="dashboard-retry">
            <RefreshCw size={16} /> {t("retry")}
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="state-box" data-testid="dashboard-loading">
        <div className="skeleton h-10 w-64" />
        <div className="skeleton h-40 w-full max-w-3xl" />
      </div>
    );
  }

  const { restaurant, reservations } = data;
  const today = new Date().toISOString().slice(0, 10);

  // إحصائيات سريعة
  const stats = [
    { label: t("dash_total"), value: reservations.length, icon: ListTodo, id: "total" },
    { label: t("dash_pending"), value: reservations.filter((r) => r.status === "pending").length, icon: Hourglass, id: "pending" },
    { label: t("dash_confirmed"), value: reservations.filter((r) => r.status === "confirmed").length, icon: CheckCircle2, id: "confirmed" },
    { label: t("dash_today"), value: reservations.filter((r) => r.date === today).length, icon: CalendarDays, id: "today" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--color-surface)" }} data-testid="restaurant-dashboard">
      {/* رأس اللوحة */}
      <header className="py-8" style={{ background: "var(--color-primary)" }}>
        <div className="container-x flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-head text-3xl font-black text-white" data-testid="dashboard-restaurant-name">
              {lang === "ar" ? restaurant.name_ar : restaurant.name_en}
            </h1>
            <p className="text-white/70 text-sm mt-1">
              {t("dash_title")} — {t("dash_live")}
            </p>
          </div>
          {/* زر تفعيل الصوت */}
          <button
            onClick={enableSound}
            data-testid="sound-toggle-btn"
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-transform hover:-translate-y-0.5 ${soundOn ? "sound-live" : ""}`}
            style={{ background: soundOn ? "var(--color-confirmed)" : "var(--color-accent)", color: "#fff" }}
          >
            {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
            {soundOn ? t("dash_sound_on") : t("dash_enable_sound")}
          </button>
        </div>
      </header>

      <main className="container-x py-10">
        {/* بطاقات الإحصائيات */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map((s) => (
            <div
              key={s.id}
              className="bg-white border p-5 flex items-center gap-4"
              style={{ borderColor: "var(--color-border)", borderRadius: "8px" }}
              data-testid={`stat-${s.id}`}
            >
              <s.icon size={26} style={{ color: "var(--color-secondary)" }} />
              <div>
                <p className="text-2xl font-black" style={{ color: "var(--color-primary)" }}>{s.value}</p>
                <p className="text-xs font-semibold" style={{ color: "var(--color-text-muted)" }}>{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* جدول الحجوزات */}
        {reservations.length === 0 ? (
          <div
            className="bg-white border p-14 text-center"
            style={{ borderColor: "var(--color-border)", borderRadius: "8px" }}
            data-testid="dashboard-empty"
          >
            <RefreshCw
              size={30}
              className="mx-auto mb-4 animate-spin"
              style={{ color: "var(--color-secondary)", animationDuration: "3s" }}
            />
            <p style={{ color: "var(--color-text-muted)" }}>{t("dash_empty")}</p>
          </div>
        ) : (
          <div
            className="dash-table-wrap bg-white border overflow-hidden"
            style={{ borderColor: "var(--color-border)", borderRadius: "8px" }}
            data-testid="reservations-table"
          >
            <table className="w-full text-sm min-w-[820px]">
              <thead>
                <tr className="text-start" style={{ background: "var(--color-surface)" }}>
                  {[
                    t("dash_th_name"),
                    t("dash_th_phone"),
                    t("dash_th_guests"),
                    t("dash_th_date"),
                    t("dash_th_time"),
                    t("dash_th_notes"),
                    t("dash_th_status"),
                    t("dash_th_actions"),
                  ].map((h) => (
                    <th key={h} className="text-start font-bold px-4 py-3.5">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reservations.map((r) => (
                  <tr
                    key={r.id}
                    className={`border-t ${newIds.includes(r.id) ? "row-new" : ""}`}
                    style={{
                      borderColor: "var(--color-border)",
                      background: newIds.includes(r.id) ? "#FDF3EF" : undefined,
                    }}
                    data-testid={`reservation-row-${r.id}`}
                  >
                    <td className="px-4 py-3.5 font-bold">{r.name}</td>
                    <td className="px-4 py-3.5" dir="ltr">{r.phone}</td>
                    <td className="px-4 py-3.5">{r.guests}</td>
                    <td className="px-4 py-3.5">{r.date}</td>
                    <td className="px-4 py-3.5">{r.time}</td>
                    <td className="px-4 py-3.5 max-w-[180px] truncate">{r.notes || "—"}</td>
                    <td className="px-4 py-3.5">
                      <span className={`status-badge status-${r.status}`} data-testid={`status-badge-${r.id}`}>
                        {t(`st_${r.status}`)}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      {r.status === "pending" && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => setStatus(r.id, "confirmed")}
                            data-testid={`confirm-btn-${r.id}`}
                            className="text-xs font-bold text-white px-3 py-1.5"
                            style={{ background: "var(--color-confirmed)", borderRadius: "6px" }}
                          >
                            {t("dash_confirm")}
                          </button>
                          <button
                            onClick={() => setStatus(r.id, "cancelled")}
                            data-testid={`cancel-btn-${r.id}`}
                            className="text-xs font-bold text-white px-3 py-1.5"
                            style={{ background: "var(--color-cancelled)", borderRadius: "6px" }}
                          >
                            {t("dash_cancel")}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
