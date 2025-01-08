import React, { useState } from "react";
import "../css/Timeline.css";
import { Link } from "react-router-dom"; // Importer Link pour la navigation
import monuments from "../data/monuments.json";
import TimelineMonumentDetail from "../components/TimelineMonumentDetail";

const Timeline = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < monuments.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const currentMonument = monuments[currentIndex];
  const leftMonument = currentIndex > 0 ? monuments[currentIndex - 1] : null;
  const rightMonument =
    currentIndex < monuments.length - 1 ? monuments[currentIndex + 1] : null;

  return (
    <div className="timeline-container">
      {/* Ligne gauche */}
      {leftMonument && <div className="timeline-line timeline-line-left" />}

      {/* Monument précédent */}
      <div className="timeline-side timeline-left">
        {leftMonument && (
          <img
            src={leftMonument.image_url}
            alt={leftMonument.name}
            onClick={handlePrevious}
            className="side-monument-image"
          />
        )}
      </div>

      {/* Monument courant */}
      <div className="timeline-center">
        <TimelineMonumentDetail monument={currentMonument} />
      </div>

      {/* Monument suivant */}
      <div className="timeline-side timeline-right">
        {rightMonument && (
          <img
            src={rightMonument.image_url}
            alt={rightMonument.name}
            onClick={handleNext}
            className="side-monument-image"
          />
        )}
      </div>

      {/* Ligne droite */}
      {rightMonument && <div className="timeline-line timeline-line-right" />}

      {/* Bouton "Afficher la liste" */}
      <div className="timeline-button-container">
        <Link to="/home" className="timeline-button">
          Afficher la liste
        </Link>
      </div>
    </div>
  );
};

export default Timeline;
