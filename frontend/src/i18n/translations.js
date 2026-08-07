// ============================================================
// ملف الترجمات — translations.js
// كل نصوص الموقع بالعربي والإنجليزي موجودة هون.
// بدك تضيف جملة للموقع؟ ضيفها هون باللغتين واستخدم t("المفتاح")
// ============================================================

export const translations = {
  ar: {
    // ---- شريط التنقل ----
    nav_home: "الرئيسية",
    nav_about: "عن دركوش",
    nav_restaurants: "المطاعم",
    nav_videos: "فيديو",
    nav_map: "الموقع",
    nav_links: "روابط المطاعم",
    brand: "دركوش",

    // ---- قسم الهيرو (الفيديو) ----
    hero_kicker: "ريف إدلب الغربي — سوريا",
    hero_title: "دركوش... لوحة من الجمال الطبيعي",
    hero_sub: "بين الجبال الخضراء وعلى ضفاف نهر العاصي، احجز طاولتك بأجمل مطاعم دركوش من أي مكان بالعالم.",
    hero_cta_book: "احجز طاولتك",
    hero_cta_explore: "اكتشف دركوش",

    // ---- قسم عن دركوش ----
    about_kicker: "جنة الله على الأرض",
    about_title: "مدينة تحتضنها الطبيعة",
    about_p1: "تُعد دركوش من أجمل المناطق الطبيعية في شمال سوريا، تقع بين الجبال الخضراء وعلى ضفاف نهر العاصي لتشكل لوحة فنية رسمتها الطبيعة بأجمل ألوانها.",
    about_p2: "تتميز دركوش بمياهها العذبة الصافية التي تنساب بين الأشجار والبساتين، حيث تنتشر أشجار الزيتون والتين والرمان، وضفاف النهر وجهة مفضلة للزوار الباحثين عن الهدوء وجلسات المياه الساحرة.",

    // ---- قسم المميزات ----
    feat_title: "ليش دركوش؟",
    feat_1_t: "طبيعة ساحرة", feat_1_d: "أنهار عذبة وشلالات عين الزرقا بين الأشجار.",
    feat_2_t: "جبال وأنهار", feat_2_d: "اجتماع الجبال مع نهر العاصي بلوحة طبيعية فريدة.",
    feat_3_t: "مياه صافية", feat_3_d: "مياه عذبة وهواء نقي بعيداً عن ضجيج المدن.",
    feat_4_t: "وجهة تصوير", feat_4_d: "مكان مثالي لمحبي الطبيعة والتصوير.",
    feat_5_t: "كرم أهلها", feat_5_d: "استقبال بقلوب مفتوحة يعكس أصالة المنطقة.",
    feat_6_t: "مطاعم نهرية", feat_6_d: "عشرات المطاعم والاستراحات على ضفاف النهر.",

    // ---- قسم المطاعم ----
    rest_kicker: "مطاعم ومقاهي دركوش",
    rest_title: "احجز طاولتك ع النهر",
    rest_sub: "اختار مطعمك المفضل، احجز باسمك وعدد أشخاصك، والمطعم رح يشوف حجزك فوراً.",
    rest_card_cta: "التفاصيل والحجز",
    rest_from: "جلسات تبدأ من شخصين",

    // ---- صفحة المطعم + فورم الحجز ----
    book_title: "احجز طاولتك",
    book_sub: "عبّي معلوماتك والحجز بيوصل للمطعم لحظياً مع تنبيه صوتي.",
    book_name: "الاسم الكامل",
    book_name_ph: "مثال: أحمد العلي",
    book_phone: "رقم الهاتف",
    book_phone_ph: "مثال: +963 9xx xxx xxx",
    book_guests: "عدد الأشخاص",
    book_date: "التاريخ",
    book_time: "الوقت",
    book_notes: "ملاحظات (اختياري)",
    book_notes_ph: "مثال: طاولة قرب النهر، مناسبة خاصة...",
    book_submit: "تأكيد الحجز",
    book_sending: "جاري الإرسال...",
    book_success_t: "تم الحجز بنجاح!",
    book_success_m: "وصل حجزك للمطعم. بانتظارك بالوقت المحدد.",
    book_error: "صار خطأ بالحجز، جرب مرة تانية.",
    book_hours: "أوقات الدوام",
    book_phone_label: "للتواصل",
    book_specialties: "مميزات المطعم",
    book_back: "كل المطاعم",

    // ---- قسم الفيديو ----
    video_title: "شاهد جمال دركوش",
    video_sub: "تدفق شلالات عين الزرقا في دركوش بعد الهطولات المطرية.",
    video_watch: "المشاهدة على يوتيوب",

    // ---- قسم الخريطة ----
    map_title: "موقع مدينة دركوش",
    map_sub: "ريف إدلب الغربي، على ضفاف نهر العاصي.",

    // ---- لوحة المطعم ----
    dash_title: "لوحة الحجوزات",
    dash_enable_sound: "تفعيل صوت التنبيه",
    dash_sound_on: "الصوت مفعّل",
    dash_total: "إجمالي الحجوزات",
    dash_pending: "قيد الانتظار",
    dash_confirmed: "مؤكدة",
    dash_today: "حجوزات اليوم",
    dash_empty: "ما في حجوزات بعد. أول ما يحجز زبون رح يطلع هون مع صوت تنبيه.",
    dash_th_name: "الاسم",
    dash_th_phone: "الهاتف",
    dash_th_guests: "الأشخاص",
    dash_th_date: "التاريخ",
    dash_th_time: "الوقت",
    dash_th_notes: "ملاحظات",
    dash_th_status: "الحالة",
    dash_th_actions: "إجراءات",
    dash_confirm: "تأكيد",
    dash_cancel: "إلغاء",
    dash_new: "حجز جديد!",
    dash_new_msg: "زبون جديد حجز طاولة",
    dash_bad_key: "الرابط غير صحيح أو المفتاح ناقص. تواصل مع إدارة الموقع.",
    dash_live: "مباشر — التحديث تلقائي كل 5 ثواني",
    st_pending: "قيد الانتظار",
    st_confirmed: "مؤكد",
    st_cancelled: "ملغي",

    // ---- صفحة روابط المطاعم (لصاحب الموقع) ----
    links_title: "روابط لوحات المطاعم",
    links_sub: "ابعث الرابط الخاص لكل مطعم — من خلاله بيشوف حجوزاته وبيصله صوت تنبيه.",
    links_copy: "نسخ الرابط",
    links_copied: "تم النسخ!",
    links_open: "فتح اللوحة",

    // ---- الفوتر ----
    footer_rights: "دركوش السورية — جميع الحقوق محفوظة",
    footer_tag: "جنة الله على الأرض",
  },

  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_restaurants: "Restaurants",
    nav_videos: "Videos",
    nav_map: "Location",
    nav_links: "Restaurant Links",
    brand: "Darkoush",

    hero_kicker: "Western Idlib Countryside — Syria",
    hero_title: "Darkoush... a masterpiece of nature",
    hero_sub: "Between green mountains on the banks of the Orontes river — book your table at Darkoush's finest restaurants from anywhere in the world.",
    hero_cta_book: "Book a Table",
    hero_cta_explore: "Explore Darkoush",

    about_kicker: "Heaven on Earth",
    about_title: "A city embraced by nature",
    about_p1: "Darkoush is one of the most beautiful natural areas in northern Syria, nestled between green mountains on the banks of the Orontes river — an artistic canvas painted by nature itself.",
    about_p2: "Darkoush is known for its pure fresh water flowing between trees and orchards of olive, fig and pomegranate. The river banks are a favorite destination for visitors seeking calm and magical waterside seating.",

    feat_title: "Why Darkoush?",
    feat_1_t: "Enchanting Nature", feat_1_d: "Fresh rivers and Ain Al-Zarqa waterfalls among the trees.",
    feat_2_t: "Mountains & Rivers", feat_2_d: "Mountains meet the Orontes in a unique natural painting.",
    feat_3_t: "Pure Waters", feat_3_d: "Fresh water and clean air away from city noise.",
    feat_4_t: "Photo Destination", feat_4_d: "A perfect place for nature and photography lovers.",
    feat_5_t: "Warm Hospitality", feat_5_d: "Open-hearted welcome reflecting the region's authenticity.",
    feat_6_t: "Riverside Dining", feat_6_d: "Dozens of restaurants and resthouses along the river.",

    rest_kicker: "Darkoush Restaurants & Cafes",
    rest_title: "Book your table by the river",
    rest_sub: "Pick your favorite restaurant, book under your name and party size — the restaurant sees your reservation instantly.",
    rest_card_cta: "Details & Booking",
    rest_from: "Seating from 2 guests",

    book_title: "Book Your Table",
    book_sub: "Fill in your details and the restaurant gets notified instantly with a sound alert.",
    book_name: "Full Name",
    book_name_ph: "e.g. Ahmad Al-Ali",
    book_phone: "Phone Number",
    book_phone_ph: "e.g. +963 9xx xxx xxx",
    book_guests: "Number of Guests",
    book_date: "Date",
    book_time: "Time",
    book_notes: "Notes (optional)",
    book_notes_ph: "e.g. table near the river, special occasion...",
    book_submit: "Confirm Booking",
    book_sending: "Sending...",
    book_success_t: "Booking confirmed!",
    book_success_m: "Your reservation reached the restaurant. See you on time.",
    book_error: "Booking failed, please try again.",
    book_hours: "Opening Hours",
    book_phone_label: "Contact",
    book_specialties: "Highlights",
    book_back: "All Restaurants",

    video_title: "See Darkoush in Motion",
    video_sub: "Ain Al-Zarqa waterfalls flowing in Darkoush after the recent rains.",
    video_watch: "Watch on YouTube",

    map_title: "Darkoush on the Map",
    map_sub: "Western Idlib countryside, on the banks of the Orontes river.",

    dash_title: "Reservations Dashboard",
    dash_enable_sound: "Enable alert sound",
    dash_sound_on: "Sound on",
    dash_total: "Total Reservations",
    dash_pending: "Pending",
    dash_confirmed: "Confirmed",
    dash_today: "Today's Bookings",
    dash_empty: "No reservations yet. Once a customer books, it appears here with a sound alert.",
    dash_th_name: "Name",
    dash_th_phone: "Phone",
    dash_th_guests: "Guests",
    dash_th_date: "Date",
    dash_th_time: "Time",
    dash_th_notes: "Notes",
    dash_th_status: "Status",
    dash_th_actions: "Actions",
    dash_confirm: "Confirm",
    dash_cancel: "Cancel",
    dash_new: "New reservation!",
    dash_new_msg: "A customer just booked a table",
    dash_bad_key: "Invalid link or missing key. Please contact the site admin.",
    dash_live: "Live — auto refresh every 5 seconds",
    st_pending: "Pending",
    st_confirmed: "Confirmed",
    st_cancelled: "Cancelled",

    links_title: "Restaurant Dashboard Links",
    links_sub: "Send each restaurant its private link — they see their reservations and get a sound alert.",
    links_copy: "Copy Link",
    links_copied: "Copied!",
    links_open: "Open Dashboard",

    footer_rights: "Darkoush Syria — All rights reserved",
    footer_tag: "Heaven on Earth",
  },
};
