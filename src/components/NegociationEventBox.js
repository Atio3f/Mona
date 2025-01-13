import React, { useEffect, useState } from "react";
import "../css/Negociation.css";

const NegotiationEventBox = ({ negociationInfos}) => {  //initialStatus, subject, opponentProposal
  const [status, setStatus] = useState(null);  //Status vaut "debut", "attente" et "accepte"
  const [myProposal, setMyProposal] = useState("");   

  useEffect(() => {
    //negociationInfos.state
    setMyProposal();
    handleStatusChange();
  }, []);

  const handleProposalChange = (e) => {
    setMyProposal(e.target.value);
  };

  const handleStatusChange = (newStatus) => {
    if(myProposal == ""){
      setStatus("debut");
    }else{
      if(5==myProposal){
        setStatus("accepte");
      }else{
        setStatus("attente");
      }
    }
  };

  return (
    <div className={`negotiation-box ${status}`}>
      <h3>{negociationInfos?.attModified ?? "yo"}</h3>
      <p>
        En {status} sur le {negociationInfos?.attModified ?? "yo"}
      </p>
      <p>Prestataire62 propose : {5}</p>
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