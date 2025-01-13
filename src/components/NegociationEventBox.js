import React, { useEffect, useState } from "react";
import "../css/Negociation.css";

const NegotiationEventBox = ({ negociationInfos}) => {  //initialStatus, subject, opponentProposal
  const [status, setStatus] = useState("");  //Status vaut "Proposition", "En attente" et "Accepté"
  const [myProposal, setMyProposal] = useState("");   

  useEffect(() => {
    //negociationInfos.state
    setMyProposal("");
    handleStatusChange();
    console.log(negociationInfos);
  }, []);

  const handleProposalChange = (e) => {
    setMyProposal(e.target.value);
  };

  const handleStatusChange = (newStatus) => {
     console.log(myProposal);
    if(myProposal == ""){
      setStatus("Proposition");
    }else{
      if(negociationInfos.newValue==myProposal){
        setStatus("Accepté");
      }else{
        setStatus("En attente");
      }
    }
  };

  const createNewNegotiation = () => {

  }

  return (
    <div>
    {negociationInfos ? (
     <div className={`negotiation-box ${status === "En attente" ? "attente" : status}`}>
        <h3>{status}</h3>
        <p>
          {negociationInfos.attModified ?? "pas renseigné"}
        </p>
        <p>Prestataire62 propose : {negociationInfos.newValue ?? 5}</p>
        <hr />
        <input
          type="text"
          value={myProposal}
          onChange={handleProposalChange}
          placeholder={myProposal !== "" ? myProposal : "Votre proposition"}
        />
        <div className="status-buttons">
          <button onClick={() => handleStatusChange("En attente")}>Envoyer</button>    
        </div>
      </div>
    ) : (
      <div className="negotiation-box empty-negotiation">
        <h3>Négocier autre chose ?</h3>
        <input
          type="text"
          value={myProposal}
          onChange={handleProposalChange}
          placeholder={myProposal !== "" ? myProposal : "Attribut négocié"}
        />
        <input
          type="text"
          value={myProposal}
          onChange={handleProposalChange}
          placeholder={myProposal !== "" ? myProposal : "Valeur associée"}
        />
        <button onClick={() => createNewNegotiation()}>
          Créer une proposition
        </button>
      </div>
    )}
    </div>
  );
};
export default NegotiationEventBox;