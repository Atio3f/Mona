import React, { useState, useEffect } from "react";
import './App.css';
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Login from "./components/Login";
import MonumentGridView from "./views/MonumentGridView";
import TimelineView from "./views/TimelineView";
import MonumentDetails from "./view/MonumentDetails";
import Header from "./components/Header";
import Calendar from "./views/CalendarView";
import UserProfile from "./views/UserProfileView";
import PrivacyPolicy from "./views/PrivacyPolicyView";
import MonumentsManagerView from "./views/MonumentsManagerView";
import EventsManagerView from "./views/EventsManagerView";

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

    const ProtectedRoute = ({ children }) => {
        return isLoggedIn ? children : <Navigate to="/" />;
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
                                <Navigate to="/home" />
                            ) : (
                                <Login onLogin={handleLogin} />
                            )
                        }
                    />
                    <Route
                        path="/home"
                        element={
                            <ProtectedRoute>
                                <MonumentGridView />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/timeline"
                        element={
                            <ProtectedRoute>
                                <TimelineView />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/calendar"
                        element={
                            <ProtectedRoute>
                                <Calendar />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/monuments/:id"
                        element={
                            <ProtectedRoute>
                                <MonumentDetails />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <UserProfile onLogout={handleLogout} />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/politique"
                        element={
                            <ProtectedRoute>
                                <PrivacyPolicy />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/myMonuments"
                        element={
                            <ProtectedRoute>
                                <MonumentsManagerView />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/myEvents"
                        element={
                            <ProtectedRoute>
                                <EventsManagerView />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </div>
        </div>
    );
}

export default App;
