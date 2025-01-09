import NegotiationEventBox from "../components/NegociationEventBox";


const  NegotiationEventView = () => {

    const openChangeEvent = (event) => {
        console.log("ACCES openChangeEvent");
    };


    return (<div>
        <Link to="/home" className="logo-container" onClick={handleBack}>
            <img src={logo} alt="Logo du projet" className="project-logo" />
            <img src={texte} alt="Mona" className="app-title" />
        </Link>

        <div className="espaceNegotiation">
            <h2>Echanges avec Prestataire62 pour nomEvenement le 12 janvier 2025</h2>
            <div className="gridNegotiation">
                {<NegotiationEventBox username={currentUser ? currentUser.name : ""} openEditChange={openChangeEvent} />}
            </div>
        </div>
    </div>);
}
export default NegotiationEventView;