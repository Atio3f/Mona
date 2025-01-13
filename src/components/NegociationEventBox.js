import React, { useEffect, useState } from "react";
import "../css/Negociation.css";

const NegotiationEventBox = ({ negociationInfos}) => {  //initialStatus, subject, opponentProposal
  const [status, setStatus] = useState("");  //Status vaut "debut", "attente" et "accepte"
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
      setStatus("debut");
    }else{
      if(negociationInfos.newValue==myProposal){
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
      <p>Prestataire62 propose : {negociationInfos?.newValue ?? 5}</p>
      <hr />
      <input
        type="text"
        value={myProposal}
        onChange={handleProposalChange}
        placeholder= {myProposal!="" ? myProposal : "Votre proposition"}
      />
      <div className="status-buttons">
        <button onClick={() => handleStatusChange("attente")}>Envoyer</button>    
      </div>
    </div>
  );
};
export default NegotiationEventBox;