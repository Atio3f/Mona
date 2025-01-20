import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/APropos.css";

const AProposView = () => {
  const navigate = useNavigate();

  const handleRegisterClick = () => {
    navigate("/register");
  };

  return (
    <div className="apropos-container">
      <section className="intro">
        <h1>À propos de notre site</h1>
        <p>
          Mona, une application web qui donne la possibilité de transformer la
          manière dont les monuments et les activités culturelles sont
          découverts et réservés. Notre projet s’articule autour de quatre
          objectifs principaux : faire connaître les monuments, les faire aimer,
          les rendre accessibles et contribuer à leur préservation. Inspirée du
          modèle de mise en relation comme Airbnb, Mona permet aux propriétaires
          de "poster" leurs monuments sur la plateforme en y intégrant des
          informations détaillées (histoire, caractéristiques, date de
          construction).
        </p>
      </section>
      <section className="user-types">
        <div className="user-type">
          <h2>Visiteur</h2>
          <p>
            En tant que visiteur, vous avez la possibilité de découvrir et
            réserver des événements uniques organisés dans des monuments
            historiques. Que ce soit des visites guidées immersives, des escape
            games, des projections ou encore des reconstitutions historiques,
            Mona vous permet d'explorer le patrimoine culturel de manière
            interactive et enrichissante.
          </p>
        </div>
        <div className="user-type">
          <h2>Propriétaire de monument</h2>
          <p>
            Vous possédez un site historique ? Grâce à Mona, vous pouvez mettre
            en avant votre monument en l'inscrivant sur notre plateforme. Vous
            pouvez publier des informations détaillées, gérer les disponibilités
            et proposer des événements afin d’attirer un nouveau public. Mona
            vous aide ainsi à valoriser votre patrimoine tout en générant des
            revenus pour assurer sa préservation.
          </p>
        </div>
        <div className="user-type">
          <h2>Prestataire d'événement</h2>
          <p>
            Vous êtes un organisateur d'événements culturels ? Mona vous permet
            de collaborer avec des propriétaires de monuments pour proposer des
            expériences uniques. Planifiez et gérez vos activités directement
            via la plateforme, bénéficiez d'une visibilité accrue et attirez un
            public passionné par l’histoire et la culture.
          </p>
        </div>
      </section>
      <div className="call-to-action">
        <button className="boutton-pas-discret" onClick={handleRegisterClick}>
          Rejoignez-nous dès maintenant !
        </button>
      </div>
    </div>
  );
};

export default AProposView;
