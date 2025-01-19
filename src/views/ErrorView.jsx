import React from "react";
import "../css/ErrorView.css";

const ErrorView = ({ title, message, actionLabel, onActionClick }) => {
    return (
        <div className="error-view">
            <div className="error-view-container">
                <h1 className="error-title">{title || "Erreur"}</h1>
                <p className="error-message">
                    {message || "Une erreur est survenue. Veuillez réessayer plus tard."}
                </p>
                {actionLabel && onActionClick && (
                    <button className="error-action-button" onClick={onActionClick}>
                        {actionLabel}
                    </button>
                )}
            </div>
        </div>
    );
};

export default ErrorView;
