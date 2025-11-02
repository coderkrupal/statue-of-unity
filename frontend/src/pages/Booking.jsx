import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Ticket.css";

export default function Ticket() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    qty: 1,
    places: [],
  });
  const [msg, setMsg] = useState("");
  const [totalPrice, setTotalPrice] = useState(0);

  const placesList = [
    { name: "Statue View Gallery", price: 150 },
    { name: "Sardar Sarovar Dam", price: 100 },
    { name: "Valley of Flowers", price: 120 },
    { name: "Museum & Exhibition Hall", price: 80 },
    { name: "Laser Show", price: 200 },
    { name: "Jungle Safari", price: 250 },
  ];

  useEffect(() => {
    const selectedPlaces = placesList.filter((p) =>
      form.places.includes(p.name)
    );
    const total = selectedPlaces.reduce((sum, p) => sum + p.price, 0);
    setTotalPrice(total * form.qty);
  }, [form.places, form.qty]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceChange = (e) => {
    const value = e.target.value;
    if (form.places.includes(value)) {
      setForm({ ...form, places: form.places.filter((p) => p !== value) });
    } else {
      setForm({ ...form, places: [...form.places, value] });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/tickets", { ...form, totalPrice });
      setMsg("✅ Ticket booked successfully!");
      setForm({ name: "", email: "", date: "", qty: 1, places: [] });
      setTotalPrice(0);
    } catch (err) {
      setMsg("❌ Booking failed, please try again.");
    }
  };

  return (
    <div className="ticket-container">
      <div className="ticket-card">
        <h1 className="title">🎟️ Book Your Tickets</h1>
        <p className="subtitle">
          Plan your visit to the Statue of Unity and nearby attractions.
        </p>

        <form onSubmit={handleSubmit} className="ticket-form">
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="qty"
              min="1"
              value={form.qty}
              onChange={handleChange}
              required
            />
          </div>

          <h3 className="section-title">🗺️ Select Places to Visit</h3>
          <div className="places-grid">
            {placesList.map((place) => (
              <label key={place.name} className="place-option">
                <input
                  type="checkbox"
                  value={place.name}
                  checked={form.places.includes(place.name)}
                  onChange={handlePlaceChange}
                />
                <span>{place.name}</span>
                <span className="price">₹{place.price}</span>
              </label>
            ))}
          </div>

          <div className="total">
            <h3>Total Price:</h3>
            <p>₹{totalPrice}</p>
          </div>

          <button type="submit" className="book-btn">
            Book Now
          </button>

          {msg && <p className="message">{msg}</p>}
        </form>
      </div>
    </div>
  );
}
