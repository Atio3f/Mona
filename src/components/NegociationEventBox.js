import React, { useState } from "react";
import "../css/Negociation.css";

const NegotiationEventBox = ({ initialStatus, subject, opponentProposal }) => {
  const [status, setStatus] = useState(initialStatus);
  const [myProposal, setMyProposal] = useState("");

  const handleProposalChange = (e) => {
    setMyProposal(e.target.value);
  };

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
  };

  return (
    <div className={`negotiation-box ${status}`}>
      <h3>{subject}</h3>
      <p>
        En {status} sur le {subject}
      </p>
      <p>Prestataire62 propose : {opponentProposal}</p>
      <hr />
      <input
        type="text"
        value={myProposal}
        onChange={handleProposalChange}
        placeholder="Votre proposition"
      />
      <div className="status-buttons">
        <button onClick={() => handleStatusChange("attente")}>Envoyer</button>
      </div>
    </div>
  );
};
export default NegotiationEventBox;