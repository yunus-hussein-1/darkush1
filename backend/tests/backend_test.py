"""API regression tests for restaurant catalog, reservations, dashboard access, and status updates."""

import os
import uuid
from datetime import date, timedelta

import pytest
import requests
from dotenv import dotenv_values

frontend_env = dotenv_values("/workspace/frontend/.env")
backend_env = dotenv_values("/workspace/backend/.env")
base_url = os.environ.get("REACT_APP_BACKEND_URL") or frontend_env.get("REACT_APP_BACKEND_URL")
if not base_url:
    # fallback for /app path used in some environments
    frontend_env = dotenv_values("/app/frontend/.env")
    base_url = frontend_env.get("REACT_APP_BACKEND_URL")
if not base_url:
    raise RuntimeError("REACT_APP_BACKEND_URL is missing")
BASE_URL = base_url.rstrip("/")
DASHBOARD_KEY = "dk-bawaba-9f2a81"
OWNER_KEY = (
    os.environ.get("OWNER_KEY")
    or backend_env.get("OWNER_KEY")
    or dotenv_values("/app/backend/.env").get("OWNER_KEY")
    or "darkoush-owner-2026"
)
SLUG = "bawabat-darkoush"


@pytest.fixture(scope="session")
def api_client():
    session = requests.Session()
    session.headers.update({"Content-Type": "application/json"})
    return session


@pytest.fixture(scope="session")
def created_reservation(api_client):
    unique = uuid.uuid4().hex[:10]
    payload = {
        "restaurant_slug": SLUG,
        "name": f"TEST_API_{unique}",
        "phone": "+963900000000",
        "guests": 3,
        "date": (date.today() + timedelta(days=7)).isoformat(),
        "time": "19:00",
        "notes": "TEST_automated reservation",
    }
    response = api_client.post(f"{BASE_URL}/api/reservations", json=payload, timeout=20)
    assert response.status_code in (200, 201), response.text
    reservation = response.json()
    assert isinstance(reservation["id"], str) and reservation["id"]
    assert reservation["name"] == payload["name"]
    assert reservation["guests"] == 3
    assert reservation["status"] == "pending"
    assert reservation["restaurant_slug"] == SLUG
    assert "created_at" in reservation
    assert "_id" not in reservation
    return reservation


class TestRestaurantCatalog:
    """Public restaurant catalog response and secrecy checks."""

    def test_list_restaurants_returns_six_without_keys(self, api_client):
        response = api_client.get(f"{BASE_URL}/api/restaurants", timeout=20)
        assert response.status_code == 200, response.text
        restaurants = response.json()
        assert isinstance(restaurants, list)
        assert len(restaurants) == 6
        assert {item["slug"] for item in restaurants} == {
            "bawabat-darkoush",
            "ain-al-sakhna",
            "nahr-al-assi",
            "ain-al-zarqa",
            "buhairat-darkoush",
            "al-jibal-al-khodr",
        }
        assert all("key" not in item and "_id" not in item for item in restaurants)
        assert all(isinstance(item["specialties_ar"], list) for item in restaurants)

    def test_get_known_and_unknown_restaurant(self, api_client):
        known = api_client.get(f"{BASE_URL}/api/restaurants/{SLUG}", timeout=20)
        assert known.status_code == 200, known.text
        data = known.json()
        assert data["slug"] == SLUG
        assert data["name_ar"] == "مطعم ومنتزه بوابة دركوش"
        assert "key" not in data and "_id" not in data

        unknown = api_client.get(f"{BASE_URL}/api/restaurants/does-not-exist", timeout=20)
        assert unknown.status_code == 404
        assert unknown.json()["detail"] == "Restaurant not found"


class TestReservations:
    """Reservation creation, dashboard persistence, authorization, and status flow."""

    def test_create_and_get_persisted_reservation(self, api_client, created_reservation):
        response = api_client.get(
            f"{BASE_URL}/api/restaurants/{SLUG}/reservations",
            params={"key": DASHBOARD_KEY},
            timeout=20,
        )
        assert response.status_code == 200, response.text
        body = response.json()
        assert body["restaurant"]["slug"] == SLUG
        assert "key" not in body["restaurant"] and "_id" not in body["restaurant"]
        persisted = next(item for item in body["reservations"] if item["id"] == created_reservation["id"])
        assert persisted["name"] == created_reservation["name"]
        assert persisted["phone"] == "+963900000000"
        assert persisted["guests"] == 3
        assert persisted["notes"] == "TEST_automated reservation"
        assert persisted["status"] == "pending"
        assert "_id" not in persisted

    def test_wrong_dashboard_key_is_forbidden(self, api_client):
        response = api_client.get(
            f"{BASE_URL}/api/restaurants/restaurant-booking-45/reservations",
            params={"key": "wrong"},
            timeout=20,
        )
        assert response.status_code == 403
        assert response.json()["detail"] == "Invalid dashboard key"

    def test_patch_status_and_verify_persistence(self, api_client, created_reservation):
        reservation_id = created_reservation["id"]
        response = api_client.patch(
            f"{BASE_URL}/api/reservations/{reservation_id}",
            params={"key": DASHBOARD_KEY},
            json={"status": "confirmed"},
            timeout=20,
        )
        assert response.status_code == 200, response.text
        assert response.json() == {"ok": True}

        fetched = api_client.get(
            f"{BASE_URL}/api/restaurants/{SLUG}/reservations",
            params={"key": DASHBOARD_KEY},
            timeout=20,
        )
        assert fetched.status_code == 200
        updated = next(item for item in fetched.json()["reservations"] if item["id"] == reservation_id)
        assert updated["status"] == "confirmed"

        cancelled = api_client.patch(
            f"{BASE_URL}/api/reservations/{reservation_id}",
            params={"key": DASHBOARD_KEY},
            json={"status": "cancelled"},
            timeout=20,
        )
        assert cancelled.status_code == 200
        verify = api_client.get(
            f"{BASE_URL}/api/restaurants/{SLUG}/reservations",
            params={"key": DASHBOARD_KEY},
            timeout=20,
        ).json()
        final = next(item for item in verify["reservations"] if item["id"] == reservation_id)
        assert final["status"] == "cancelled"

    def test_patch_rejects_wrong_key_invalid_status_and_unknown_id(self, api_client, created_reservation):
        wrong_key = api_client.patch(
            f"{BASE_URL}/api/reservations/{created_reservation['id']}",
            params={"key": "wrong"},
            json={"status": "confirmed"},
            timeout=20,
        )
        assert wrong_key.status_code == 403
        assert wrong_key.json()["detail"] == "Invalid dashboard key"

        invalid = api_client.patch(
            f"{BASE_URL}/api/reservations/{created_reservation['id']}",
            params={"key": DASHBOARD_KEY},
            json={"status": "deleted"},
            timeout=20,
        )
        assert invalid.status_code == 400
        assert invalid.json()["detail"] == "Invalid status"

        missing = api_client.patch(
            f"{BASE_URL}/api/reservations/not-a-real-id",
            params={"key": DASHBOARD_KEY},
            json={"status": "confirmed"},
            timeout=20,
        )
        assert missing.status_code == 404
        assert missing.json()["detail"] == "Reservation not found"

    @pytest.mark.parametrize("guests", [0, 101])
    def test_create_rejects_guest_count_outside_limits(self, api_client, guests):
        response = api_client.post(
            f"{BASE_URL}/api/reservations",
            json={
                "restaurant_slug": SLUG,
                "name": "TEST_INVALID_GUESTS",
                "phone": "+963900000000",
                "guests": guests,
                "date": (date.today() + timedelta(days=2)).isoformat(),
                "time": "19:00",
                "notes": "",
            },
            timeout=20,
        )
        assert response.status_code == 422
        detail = response.json()["detail"]
        assert isinstance(detail, list) and any(item["loc"][-1] == "guests" for item in detail)

    def test_create_rejects_unknown_restaurant(self, api_client):
        response = api_client.post(
            f"{BASE_URL}/api/reservations",
            json={
                "restaurant_slug": "does-not-exist",
                "name": "TEST_UNKNOWN_RESTAURANT",
                "phone": "+963900000000",
                "guests": 2,
                "date": (date.today() + timedelta(days=2)).isoformat(),
                "time": "19:00",
            },
            timeout=20,
        )
        assert response.status_code == 404
        assert response.json()["detail"] == "Restaurant not found"

    def test_create_rejects_malformed_required_fields(self, api_client):
        response = api_client.post(
            f"{BASE_URL}/api/reservations",
            json={
                "restaurant_slug": SLUG,
                "name": "TEST_ ",
                "phone": "",
                "guests": 2,
                "date": "not-a-date",
                "time": "99:99",
                "notes": "TEST_invalid required fields",
            },
            timeout=20,
        )
        assert response.status_code == 422, (
            "Malformed phone/date/time should fail request validation, "
            f"but API returned {response.status_code}: {response.text}"
        )


class TestOwnerLinks:
    """Owner dashboard links payload used by the links page."""

    def test_admin_links_requires_owner_key(self, api_client):
        unauth = api_client.get(f"{BASE_URL}/api/admin/links", timeout=20)
        assert unauth.status_code == 401

        bad = api_client.get(
            f"{BASE_URL}/api/admin/links",
            headers={"X-Owner-Key": "wrong"},
            timeout=20,
        )
        assert bad.status_code == 401

    def test_admin_links_lists_all_restaurant_dashboards(self, api_client):
        response = api_client.get(
            f"{BASE_URL}/api/admin/links",
            headers={"X-Owner-Key": OWNER_KEY},
            timeout=20,
        )
        assert response.status_code == 200, response.text
        links = response.json()
        assert isinstance(links, list) and len(links) == 6
        by_slug = {item["slug"]: item for item in links}
        assert by_slug[SLUG]["key"] == DASHBOARD_KEY
        assert all(set(item) == {"slug", "key", "name_ar", "name_en"} for item in links)
