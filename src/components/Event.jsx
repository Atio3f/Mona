import { useNavigate } from "react-router-dom";

const Event = ({ event }) => {
    const navigate = useNavigate();

    return (
        <div className="event">
            <div className="creator">
                <img
                    src={ profilePicture } // photo profile du créateur
                    alt={ login }
                    className="creator-pp"
                />
                <p className="creator-name"> { login } </p>
            </div>

            <div className="description">
                <span className="description-title"> { name } </span>
                <p className="actual-description"> { description } </p>
            </div>

            <div className="actions">
                <button
                    className="icon-button"
                    onClick={(e) => {
                        // add to basket
                    }}
                >
                    🛒
                </button>
            </div>
        </div>
    );
};

export default Event;
