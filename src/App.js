import React from "react";
import './App.css';
import HomePage from './pages/HomePage'; // Importation de HomePage
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import MonumentGrid from "./components/MonumentGrid";
import Timeline from "./components/Timeline";
import MonumentDetails from "./components/MonumentDetails";
import Header from "./components/Header";
import Calendar from "./components/Calendar";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Page Login sans Header */}
          <Route path="/" element={<Login />} />

          {/* Page MonumentGrid avec Header */}
          <Route
            path="/home"
            element={
              <>
                <MonumentGrid />
              </>
            }
          />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/calendar" element={<Calendar />} />
            <Route
                path="/monuments/:id"
                element={<MonumentDetails />}
            />
        </Routes>
      </div>
    </Router>
  );
}

export default App;