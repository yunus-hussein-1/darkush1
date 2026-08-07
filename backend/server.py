# ============================================================
#   دركوش السورية — السيرفر الخلفي (FastAPI + MongoDB)
#   هاد الملف مسؤول عن:
#   1) قائمة المطاعم (تنزرع بقاعدة البيانات أول تشغيل)
#   2) استقبال حجوزات الزبائن
#   3) لوحة كل مطعم (محمية بمفتاح سري خاص بكل مطعم)
# ============================================================
from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import uuid
from pathlib import Path
from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# الاتصال بقاعدة البيانات (العنوان واسم القاعدة من ملف .env فقط)
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


# ------------------------------------------------------------
# قائمة مطاعم دركوش — تقدر تعدل الأسماء والصور والأرقام من هنا
# key = المفتاح السري للوحة المطعم (بيظهر برابط اللوحة)
# ------------------------------------------------------------
RESTAURANTS = [
    {
        "slug": "bawabat-darkoush",
        "key": "dk-bawaba-7741",
        "name_ar": "مطعم ومنتزه بوابة دركوش",
        "name_en": "Bawabat Darkoush Restaurant & Park",
        "desc_ar": "إطلالة مباشرة على نهر العاصي مع جلسات عائلية وأجواء طبيعية هادئة، مشهور بالمأكولات الشرقية والمشاوي ضمن بيئة تجمع بين المطعم والمنتزه.",
        "desc_en": "Direct view over the Orontes river with family seating and calm natural vibes, famous for oriental dishes and grills in a restaurant-park setting.",
        "image": "https://images.unsplash.com/photo-1782215923072-e9988432bf5e?crop=entropy&cs=srgb&fm=jpg&q=85",
        "phone": "+963 000 000 001",
        "hours_ar": "يومياً من 10 صباحاً حتى 12 ليلاً",
        "hours_en": "Daily 10 AM - 12 AM",
        "specialties_ar": ["مشاوي", "مأكولات شرقية", "جلسات نهرية"],
        "specialties_en": ["Grills", "Oriental dishes", "Riverside seating"],
    },
    {
        "slug": "ain-al-sakhna",
        "key": "dk-sakhna-5520",
        "name_ar": "مطعم عين السخنة",
        "name_en": "Ain Al-Sakhna Restaurant",
        "desc_ar": "ليس مجرد مطعم، بل رحلة بين الطبيعة والمذاق الأصيل. يشتهر بأطباق السمك النهري والبحري، جولات بالقوارب، وملحق ألعاب للأطفال.",
        "desc_en": "Not just a restaurant, but a journey between nature and authentic taste. Famous for river & sea fish dishes, boat rides, and a kids play area.",
        "image": "https://images.unsplash.com/photo-1694283725126-b993ce1f65e4?crop=entropy&cs=srgb&fm=jpg&q=85",
        "phone": "+963 000 000 002",
        "hours_ar": "يومياً من 9 صباحاً حتى 11 ليلاً",
        "hours_en": "Daily 9 AM - 11 PM",
        "specialties_ar": ["سمك نهري", "قوارب", "ألعاب أطفال"],
        "specialties_en": ["River fish", "Boat rides", "Kids area"],
    },
    {
        "slug": "nahr-al-assi",
        "key": "dk-assi-3318",
        "name_ar": "مطعم نهر العاصي",
        "name_en": "Nahr Al-Assi Restaurant",
        "desc_ar": "جلسات على ضفاف النهر مباشرة مع أشهى المشاوي والمقبلات الشامية، وأصوات المياه ترافق سهرتك.",
        "desc_en": "Seating right on the river banks with the tastiest grills and Levantine appetizers, accompanied by the sound of flowing water.",
        "image": "https://images.unsplash.com/photo-1542528180-0c79567c66de?crop=entropy&cs=srgb&fm=jpg&q=85",
        "phone": "+963 000 000 003",
        "hours_ar": "يومياً من 11 صباحاً حتى 1 بعد منتصف الليل",
        "hours_en": "Daily 11 AM - 1 AM",
        "specialties_ar": ["مشاوي", "مقبلات شامية", "أراكيل"],
        "specialties_en": ["Grills", "Levantine mezze", "Shisha"],
    },
    {
        "slug": "ain-al-zarqa",
        "key": "dk-zarqa-9904",
        "name_ar": "منتزه ومطعم عين الزرقا",
        "name_en": "Ain Al-Zarqa Park & Restaurant",
        "desc_ar": "عند نبع عين الزرقا الشهير بشلالاته، أجواء باردة صيفاً وإطلالات على المياه المتدفقة بين الأشجار.",
        "desc_en": "At the famous Ain Al-Zarqa spring with its waterfalls, cool summer breeze and views of water flowing between the trees.",
        "image": "https://images.unsplash.com/photo-1605270160644-d52c6515c141?crop=entropy&cs=srgb&fm=jpg&q=85",
        "phone": "+963 000 000 004",
        "hours_ar": "يومياً من 8 صباحاً حتى 10 ليلاً",
        "hours_en": "Daily 8 AM - 10 PM",
        "specialties_ar": ["فطور شعبي", "شلالات", "جلسات عائلية"],
        "specialties_en": ["Traditional breakfast", "Waterfalls", "Family seating"],
    },
    {
        "slug": "buhairat-darkoush",
        "key": "dk-buhaira-2267",
        "name_ar": "مطعم بحيرة دركوش",
        "name_en": "Darkoush Lake Restaurant",
        "desc_ar": "على ضفاف بحيرة دركوش الهادئة، وجهة محبي التنزه وصيد الأسماك وركوب القوارب مع سفرة شامية غنية.",
        "desc_en": "On the calm shores of Darkoush lake, a destination for hiking, fishing and boat lovers with a rich Levantine table.",
        "image": "https://images.unsplash.com/photo-1785734290864-eca98549d0b6?crop=entropy&cs=srgb&fm=jpg&q=85",
        "phone": "+963 000 000 005",
        "hours_ar": "يومياً من 10 صباحاً حتى 11 ليلاً",
        "hours_en": "Daily 10 AM - 11 PM",
        "specialties_ar": ["سمك مشوي", "صيد أسماك", "إطلالة بحيرة"],
        "specialties_en": ["Grilled fish", "Fishing", "Lake view"],
    },
    {
        "slug": "al-jibal-al-khodr",
        "key": "dk-jibal-6153",
        "name_ar": "استراحة الجبال الخضر",
        "name_en": "Green Mountains Resthouse",
        "desc_ar": "بين الجبال الخضراء المطلة على الوادي، مكان هادئ للعائلات مع قهوة عربية وأكل بيتي على الأصول.",
        "desc_en": "Between the green mountains overlooking the valley, a calm family spot with Arabic coffee and authentic homemade food.",
        "image": "https://images.unsplash.com/photo-1536048810607-3dc7f86981cb?crop=entropy&cs=srgb&fm=jpg&q=85",
        "phone": "+963 000 000 006",
        "hours_ar": "يومياً من 9 صباحاً حتى 10 ليلاً",
        "hours_en": "Daily 9 AM - 10 PM",
        "specialties_ar": ["أكل بيتي", "قهوة عربية", "إطلالة جبلية"],
        "specialties_en": ["Homemade food", "Arabic coffee", "Mountain view"],
    },
]


# ------------------------------------------------------------
# نماذج البيانات (Pydantic) — للتحقق من المدخلات
# ------------------------------------------------------------
class ReservationCreate(BaseModel):
    restaurant_slug: str
    name: str
    phone: str
    guests: int = Field(ge=1, le=100)
    date: str
    time: str
    notes: Optional[str] = ""


class StatusUpdate(BaseModel):
    status: str  # pending | confirmed | cancelled


# ------------------------------------------------------------
# المسارات (Endpoints)
# ------------------------------------------------------------
@api_router.get("/")
async def root():
    return {"message": "Darkoush API"}


# كل المطاعم (بدون المفتاح السري — ما منعرضه للعموم)
@api_router.get("/restaurants")
async def list_restaurants():
    docs = await db.restaurants.find({}, {"_id": 0, "key": 0}).to_list(100)
    return docs


# مطعم واحد حسب الـ slug
@api_router.get("/restaurants/{slug}")
async def get_restaurant(slug: str):
    doc = await db.restaurants.find_one({"slug": slug}, {"_id": 0, "key": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Restaurant not found")
    return doc


# إنشاء حجز جديد من الزبون
@api_router.post("/reservations")
async def create_reservation(data: ReservationCreate):
    rest = await db.restaurants.find_one({"slug": data.restaurant_slug})
    if not rest:
        raise HTTPException(status_code=404, detail="Restaurant not found")
    doc = data.model_dump()
    doc["id"] = str(uuid.uuid4())
    doc["status"] = "pending"
    doc["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.reservations.insert_one(doc)
    doc.pop("_id", None)
    return doc


# حجوزات مطعم معيّن — محمي بالمفتاح السري الخاص بالمطعم
@api_router.get("/restaurants/{slug}/reservations")
async def restaurant_reservations(slug: str, key: str = Query(...)):
    rest = await db.restaurants.find_one({"slug": slug})
    if not rest or rest.get("key") != key:
        raise HTTPException(status_code=403, detail="Invalid dashboard key")
    docs = await db.reservations.find(
        {"restaurant_slug": slug}, {"_id": 0}
    ).sort("created_at", -1).to_list(500)
    return {"restaurant": {k: v for k, v in rest.items() if k not in ("_id", "key")}, "reservations": docs}


# تغيير حالة الحجز (تأكيد / إلغاء) — محمي بالمفتاح
@api_router.patch("/reservations/{reservation_id}")
async def update_reservation(reservation_id: str, data: StatusUpdate, key: str = Query(...)):
    if data.status not in ("pending", "confirmed", "cancelled"):
        raise HTTPException(status_code=400, detail="Invalid status")
    res = await db.reservations.find_one({"id": reservation_id})
    if not res:
        raise HTTPException(status_code=404, detail="Reservation not found")
    rest = await db.restaurants.find_one({"slug": res["restaurant_slug"]})
    if not rest or rest.get("key") != key:
        raise HTTPException(status_code=403, detail="Invalid dashboard key")
    await db.reservations.update_one({"id": reservation_id}, {"$set": {"status": data.status}})
    return {"ok": True}


# صفحة الروابط لصاحب الموقع: روابط لوحات كل المطاعم
@api_router.get("/admin/links")
async def admin_links():
    docs = await db.restaurants.find({}, {"_id": 0, "slug": 1, "key": 1, "name_ar": 1, "name_en": 1}).to_list(100)
    return docs


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# زرع المطاعم بقاعدة البيانات عند تشغيل السيرفر (ما بيكرر الموجود)
@app.on_event("startup")
async def seed_restaurants():
    for r in RESTAURANTS:
        await db.restaurants.update_one({"slug": r["slug"]}, {"$setOnInsert": r}, upsert=True)
    logger.info("Restaurants seeded")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
