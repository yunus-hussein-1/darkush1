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
  return audioCtx;
};

// تشغيل نغمة واحدة بتردد ووقت معيّن
const playTone = (freq, start, duration = 0.45, volume = 0.32) => {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator(); // مولّد الموجة الصوتية
  const gain = audioCtx.createGain(); // للتحكم بشدة الصوت
  osc.type = "sine"; // موجة ناعمة
  osc.frequency.value = freq;

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.03); // هجوم سريع
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration); // خفوت تدريجي

  osc.connect(gain).connect(audioCtx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
};

// تشغيل نغمة التنبيه: ثلاث نغمات متتالية (دينغ-دينغ-دينغ)
export const playReservationSound = () => {
  try {
    unlockAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    // النغمات: ترددات موسيقية لطيفة (نغمة صاعدة) — لا، ري، صول
    const notes = [880, 1174.66, 1567.98];
    notes.forEach((freq, i) => {
      playTone(freq, now + i * 0.18, 0.5, 0.35);
    });
  } catch (e) {
    // إذا المتصفح ما دعم الصوت منكمل بدون ما نكسر الصفحة
    console.warn("Sound not supported", e);
  }
};
