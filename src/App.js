import React, { useState, useEffect } from "react";
import './App.css';
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import MonumentGrid from "./components/MonumentGrid";
import Timeline from "./components/Timeline";
import MonumentDetails from "./components/MonumentDetails";
import Header from "./components/Header";
import Calendar from "./components/Calendar";
import UserProfile from "./components/UserProfile";
import PrivacyPolicy from "./components/PrivacyPolicy";
import MonumentsManagerView from "./components/MonumentsManagerView";
import EventsManagerView from "./components/EventsManagerView";
function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setIsLoggedIn(true);
        }
    }, []);

    const handleLogin = (username, password) => {
        const mockUser = {
            username: "louis",
            password: "1234",
            name: "Louis Martel",
            address: "8 Quai Stéphane Jay",
            birthDate: "12/12/1985",
            email: "louis.martel@email.com",
        };

        if (username === mockUser.username && password === mockUser.password) {
            sessionStorage.setItem("user", JSON.stringify(mockUser));
            setUser(mockUser);
            setIsLoggedIn(true);
        } else {
            alert("Nom d'utilisateur ou mot de passe incorrect.");
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem("user");
        setUser(null);
        setIsLoggedIn(false);
    };

    return (
        <div className="App">
            {isLoggedIn && <Header username={user?.name} />}
            <div className="app-content">
                <Routes>
                    <Route
                        path="/"
                        element={
                            isLoggedIn ? (
                                <Navigate to="/profile" />
                            ) : (
                                <Login onLogin={handleLogin} />
                            )
                        }
                    />
                    <Route path="/home" element={<MonumentGrid />} />
                    <Route path="/timeline" element={<Timeline />} />
                    <Route path="/calendar" element={<Calendar />} />
                    <Route path="/monuments/:id" element={<MonumentDetails />} />
                    <Route path="/profile" element={<UserProfile onLogout={handleLogout} />} />
                    <Route path="/politique" element={<PrivacyPolicy />} />
                    <Route path="/myMonuments" element={<MonumentsManagerView />} />
                    <Route path="/myEvents" element={<EventsManagerView/>} />
                </Routes>
            </div>
        </div>
    );
}

export default App;
