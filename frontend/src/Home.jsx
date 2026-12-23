import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import venkateswara from "./assets/hero.png";
import "./App.css";

function Home() {
  const [temple, setTemple] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [date, setDate] = useState("");
  const [tickets, setTickets] = useState(1);
  const [message, setMessage] = useState("");

  // MongoDB temple data
  const [temples, setTemples] = useState([]);
  const [error, setError] = useState("");

  // Fetch temples from backend
  useEffect(() => {
  const API_URL = import.meta.env.VITE_API_URL;

  fetch(`${API_URL}/api/temples`)
    .then((res) => {
      if (!res.ok) {
        throw new Error("Failed to fetch temples");
      }
      return res.json();
    })
    .then((data) => {
      setTemples(data);
    })
    .catch((error) => {
      console.error("Temple API Error:", error);
      setError("Unable to load temples. Please check the backend.");
    });
}, []);

  // Existing local temple photos
  const templeImages = {
    "Tirumala Temple": "/images/tirumala.png",
    "Srisailam Temple": "/images/srisailam.png",
    "Kanipakam Temple": "/images/kanipakam.png"
  };

  // Booking function
  function submitBooking(e) {
    e.preventDefault();

    if (!/^[6-9][0-9]{9}$/.test(mobile)) {
      setMessage("Please enter a valid 10 digit mobile number.");
      return;
    }

    if (!temple) {
      setMessage("Please select a temple first.");
      return;
    }

    const email = sessionStorage.getItem("loggedInEmail");

    if (!email) {
      setMessage("Please login again to book darshan.");
      return;
    }

    const bookingDetails = {
      ticketId: "DE-" + Date.now(),
      name,
      mobile,
      temple,
      date,
      tickets: Number(tickets),
      email
    };

    const savedBookings = JSON.parse(
      localStorage.getItem("darshanBookings") || "[]"
    );

    savedBookings.push(bookingDetails);

    localStorage.setItem(
      "darshanBookings",
      JSON.stringify(savedBookings)
    );

    setMessage("Your Darshan Booking Successful! Your ticket is ready.");

    // Clear form after booking
    setTemple("");
    setName("");
    setMobile("");
    setDate("");
    setTickets(1);
  }

  return (
    <div
      className="App home-background"
      style={{ backgroundImage: `url(${venkateswara})` }}
    >
      {/* Navigation Bar */}
      <nav>
        <h2>🙏 DarshanEase</h2>
        <a href="#home">Home</a>
        <a href="#temples">Temples</a>
        <a href="#booking">Booking</a>
        <Link to="/my-bookings">My Bookings</Link>
      </nav>

      {/* Home Section */}
      <section className="hero" id="home">
        <h1>Welcome to DarshanEase</h1>
        <p>Book Your Temple Darshan Easily Online</p>
      </section>

      {/* Temples Section */}
      <section id="temples" className="temples-section">
        <h1>🙏 Popular Temples</h1>
        <p>Explore and book your favourite temple darshan</p>

        {error && <p>{error}</p>}

        <div className="temple-container">
          {temples.map((item) => (
            <div className="temple-card" key={item._id}>
              <img
                src={templeImages[item.name] || item.image}
                alt={item.name}
              />

              <h2>{item.name}</h2>
              <p>{item.location}</p>

              <button
                type="button"
                onClick={() => {
                  setTemple(item.name);
                  document
                    .getElementById("booking")
                    .scrollIntoView({ behavior: "smooth" });
                }}
              >
                Book Darshan
              </button>

              <button
                type="button"
                onClick={() => window.open(item.map, "_blank")}
              >
                View Location
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="booking">
        <h1>🙏 Book Your Darshan</h1>

        <form onSubmit={submitBooking}>
          <label>Selected Temple</label>
          <input value={temple} readOnly required />

          <label>Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            placeholder="Enter 10 digit mobile number"
            value={mobile}
            onChange={(e) => {
              const value = e.target.value;
              if (/^[0-9]*$/.test(value) && value.length <= 10) {
                setMobile(value);
              }
            }}
            pattern="[6-9][0-9]{9}"
            title="Enter a valid 10 digit Indian mobile number"
            required
          />

          <label>Darshan Date</label>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>Number of Tickets</label>
          <input
            type="number"
            min="1"
            max="10"
            value={tickets}
            onChange={(e) => setTickets(e.target.value)}
            required
          />

          <button type="submit">Submit Booking</button>
        </form>

        {message && <h3>{message}</h3>}
      </section>
    </div>
  );
}

export default Home;