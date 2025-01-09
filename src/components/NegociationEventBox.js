const  NegotiationEventView = (openEditChange) => {
    return (<div className="desaccord" onClick={openEditChange}>
       <p>En désaccord</p>
       <p>Prix</p>
       <p>12€/pers</p><hr/><p>8€/pers</p>
        
    </div>);
}
export default NegotiationEventView;