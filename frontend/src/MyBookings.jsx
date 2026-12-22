import React from "react";
import { QRCodeSVG } from "qrcode.react";
import "./MyBookings.css";

function MyBookings() {
  const email = sessionStorage.getItem("loggedInEmail");

  const allBookings = JSON.parse(
    localStorage.getItem("darshanBookings") || "[]"
  );

  const bookings = allBookings.filter(
    booking => booking.email === email
  );

  return (
    <div className="my-bookings">
      <h1>🙏 My Darshan Bookings</h1>

      {bookings.length === 0 ? (
        <p>No bookings found. Please book your darshan.</p>
      ) : (
        bookings.map(booking => (
          <div className="ticket-card" key={booking.ticketId}>
            <h2>DarshanEase E-Ticket</h2>
            <p>Om Namo Venkatesaya 🙏</p>

            <div className="ticket-details">
              <p><b>Ticket ID:</b> {booking.ticketId}</p>
              <p><b>Name:</b> {booking.name}</p>
              <p><b>Temple:</b> {booking.temple}</p>
              <p><b>Mobile:</b> {booking.mobile}</p>
              <p><b>Date:</b> {booking.date}</p>
              <p><b>Tickets:</b> {booking.tickets}</p>
            </div>

            <QRCodeSVG
              value={JSON.stringify(booking)}
              size={150}
            />

            <p className="ticket-note">
              Please show this ticket at the time of your visit.
            </p>

            <button onClick={() => window.print()}>
              Print Ticket
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default MyBookings;