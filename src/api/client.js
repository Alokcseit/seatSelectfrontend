

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

// ── Seats API ─────────────────────────────────────────────────────────────────
export const seatsApi = {
  /** Fetch all seats, optional eventId filter */
  getAll: (eventId) =>
    request(`/seats${eventId ? `?eventId=${eventId}` : ""}`),

  /** Fetch a single seat */
  getById: (id) => request(`/seats/${id}`),
};

//Booking Api
export const bookingsApi = {

  create: (payload) =>
    request("/bookings", { method: "POST", body: JSON.stringify(payload) }),

  getAll: () => request("/bookings"),


  getById: (id) => request(`/bookings/${id}`),

  cancel: (id) => request(`/bookings/${id}`, { method: "DELETE" }),
};