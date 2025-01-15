import React from "react";
import "../css/ParcheminPopup.css";

const ParcheminPopup = ({ isOpen, title, content, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="popup-overlay">
            <div className="popup-content">
                <button className="close-button" onClick={onClose}>
                    &times; {/* Unicode character for "×" */}
                </button>
                <h2 className="popup-title">{title}</h2>
                <div className="popup-body">{content}</div>
            </div>
        </div>
    );
};

export default ParcheminPopup;
