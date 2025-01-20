import React, { useState, useEffect } from "react";
import "./App.css";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Login from "./components/Login";
import MonumentGridView from "./views/MonumentGridView";
import TimelineView from "./views/TimelineView";
import MonumentDetails from "./views/MonumentDetails";
import Header from "./components/Header";
import Calendar from "./views/CalendarView";
import UserProfile from "./views/UserProfileView";
import PrivacyPolicy from "./views/PrivacyPolicyView";
import MonumentsManagerView from "./views/MonumentsManagerView";
import EventsManagerView from "./views/EventsManagerView";
import NegotiationEventView from "./views/NegotiationEventView";
import Register from "./components/Register";
import CreateEventView from "./views/CreateEventView";
import EventList from "./views/EventList";
import Cart from "./views/CartView";
import AchatView from "./views/AchatView";
import AdminView from "./views/AdminView.jsx";
<<<<<<< HEAD
import TestEventView from "./views/TestEventView";
=======
import Home from "./views/Home";
>>>>>>> 4eac8c602dd562455c1b08a623b474b2381598fc

function App() {
  const [user, setUser] = useState(null);
  const [eventId, setEventId] = useState(-1);
  const location = useLocation();

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    const eventId =
      location.pathname === "/negociation"
        ? sessionStorage.getItem("eventId")
        : -1;
    if (eventId) {
      setEventId(eventId);
    }
  }, [location]);

  return (
    <div className="App">
      {/* Header visible sauf pour certaines pages */}
      {location.pathname !== "/login" && location.pathname !== "/register" && (
        <Header currentPath={location.pathname} />
      )}

<<<<<<< HEAD
        {/* Contenu principal */}
        <div className="app-content">
          <Routes>
            <Route path="/*" element={<Navigate to="/home" />} />
            <Route path="/" element={<Navigate to="/home" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<MonumentGridView />} />
            <Route path="/event" element={<EventList />} />
            <Route path="/timeline" element={<TimelineView />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/monuments/:id" element={<MonumentDetails />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/politique" element={<PrivacyPolicy />} />
            <Route path="/myMonuments" element={<MonumentsManagerView />} />
            <Route path="/createEvent" element={<CreateEventView />} />
            <Route path="/myEvents" element={<EventsManagerView />} />
            <Route path="/negociation" element={<NegotiationEventView />} />
            <Route path="/register" element={<Register />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/achat" element={<AchatView />} />
            <Route path="/admin" element={<AdminView />} />
            <Route path="/testEvent" element={<TestEventView />} />
          </Routes>
        </div>
=======
      {/* Contenu principal */}
      <div className="app-content">
        <Routes>
          <Route path="/*" element={<Navigate to="/home" />} />
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/event" element={<EventList />} />
          <Route path="/timeline" element={<TimelineView />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/monuments" element={<MonumentGridView />} />
          <Route path="/monuments/:id" element={<MonumentDetails />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/politique" element={<PrivacyPolicy />} />
          <Route path="/myMonuments" element={<MonumentsManagerView />} />
          <Route path="/createEvent" element={<CreateEventView />} />
          <Route path="/myEvents" element={<EventsManagerView />} />
          <Route path="/negociation" element={<NegotiationEventView />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/achat" element={<AchatView />} />
          <Route path="/admin" element={<AdminView />} />
        </Routes>
>>>>>>> 4eac8c602dd562455c1b08a623b474b2381598fc
      </div>
    </div>
  );
}

export default App;
