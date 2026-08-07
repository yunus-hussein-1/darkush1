// ============================================================
// ملف الصوت — sound.js
// نغمة تنبيه بتطلع عند المطعم وقت يجي حجز جديد.
// مبنية بـ Web Audio API (بدون أي ملف صوتي خارجي).
// ملاحظة: المتصفحات بتمنع الصوت قبل ما المستخدم يتفاعل مع
// الصفحة، لذلك في زر "تفعيل الصوت" باللوحة بينادي unlockAudio.
// ============================================================

let audioCtx = null;

// تجهيز/فتح سياق الصوت — لازم تنادى من ضغطة زر (سياسة المتصفح)
export const unlockAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
};

// تشغيل نغمة التنبيه: ثلاث نغمات متتالية (دينغ-دينغ-دينغ)
export const playReservationSound = () => {
  try {
    unlockAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    // النغمات: ترددات موسيقية لطيفة (نغمة صاعدة)
    const notes = [880, 1174.66, 1567.98]; // لا، ري، صول
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();  // مولّد الموجة الصوتية
      const gain = audioCtx.createGain();        // للتحكم بشدة الصوت
      osc.type = "sine";                         // موجة ناعمة
      osc.frequency.value = freq;

      const start = now + i * 0.18;              // كل نغمة بعد اللي قبلها
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.35, start + 0.03); // هجوم سريع
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.5); // خفوت تدريجي

      osc.connect(gain).connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + 0.55);
    });
  } catch (e) {
    // إذا المتصفح ما دعم الصوت منكمل بدون ما نكسر الصفحة
    console.warn("Sound not supported", e);
  }
};
