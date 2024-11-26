import React, { useState } from "react";
import MonumentCard from "../components/MonumentCard";
import SearchBar from "../components/SearchBar";
import MonumentGrid from "../components/MonumentGrid";
import "../css/HomePage.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const HomePage = () => {
    return (
      <div className="home-page">
        {/* Affichage de MonumentGrid */}
        <MonumentGrid />
      </div>
    );
  };
  
  export default HomePage;