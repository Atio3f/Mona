import React, { useState, useEffect } from "react";
import "./App.css";
import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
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
import EventListView from "./views/EventListView";
import Cart from "./views/CartView";
import AchatView from "./views/AchatView";
import AdminView from "./views/AdminView.jsx";
import Home from "./views/HomeView";
import EvenementDetail from "./views/EvenementDetailsView";

import HomeView from "./views/HomeView";
import DevenirPrestataire from "./views/DevenirPrestataireView";

function App() {
  const [user, setUser] = useState(null);
  const [eventId, setEventId] = useState(-1);
  const location = useLocation();
  const navigate = useNavigate();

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

  useEffect(() => {
    if (!user) {
      navigate("/event");
    }
  }, [user]);

  return (
    <div className="App">
      {/* Header visible sauf pour certaines pages */}
      {location.pathname !== "/login" &&
        location.pathname !== "/register" &&
        location.pathname !== "/" && <Header currentPath={location.pathname} />}

      {/* Contenu principal */}
      <div className="main-app-content">
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/login" element={<Login />} />
          <Route path="/event" element={<EventListView />} />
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
          <Route path="/evenement/:evenementId" element={<EvenementDetail />} />
          <Route path="/devenirPrestataire" element={<DevenirPrestataire />} />
          <Route path="/*" element={<Navigate />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
