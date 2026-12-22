import React from "react";
import ReactDOM from "react-dom/client";
import MyBookings from "./MyBookings.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import Login from "./Login.jsx";
import Home from "./Home.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/my-bookings" element={<MyBookings />} />
    </Routes>
  </BrowserRouter>
);