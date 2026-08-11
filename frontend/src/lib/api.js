// ============================================================
// ملف الاتصال بالسيرفر — api.js
// كل طلبات الـ API مجمعة هون حتى لو بدنا نعدل شي يكون بمكان واحد
// ============================================================
import axios from "axios";

// عنوان السيرفر من ملف البيئة (.env) — ما منكتبه هون أبداً
const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

// جلب كل المطاعم (للصفحة الرئيسية)
export const fetchRestaurants = () =>
  axios.get(`${API}/restaurants`).then((r) => r.data);

// جلب مطعم واحد (لصفحة التفاصيل والحجز)
export const fetchRestaurant = (slug) =>
  axios.get(`${API}/restaurants/${slug}`).then((r) => r.data);

// إرسال حجز جديد من الزبون
export const createReservation = (data) =>
  axios.post(`${API}/reservations`, data).then((r) => r.data);

// جلب حجوزات مطعم (للوحة المطعم — بتطلب المفتاح السري)
export const fetchReservations = (slug, key) =>
  axios
    .get(`${API}/restaurants/${slug}/reservations`, { params: { key } })
    .then((r) => r.data);

// تغيير حالة الحجز (تأكيد/إلغاء) من لوحة المطعم
export const updateReservationStatus = (id, status, key) =>
  axios
    .patch(`${API}/reservations/${id}`, { status }, { params: { key } })
    .then((r) => r.data);

// جلب روابط لوحات المطاعم — محمي بمفتاح صاحب الموقع
// ownerKey بينرسل بهيدر X-Owner-Key
export const fetchAdminLinks = (ownerKey) =>
  axios
    .get(`${API}/admin/links`, { headers: { "X-Owner-Key": ownerKey } })
    .then((r) => r.data);
