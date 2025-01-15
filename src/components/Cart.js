import MonumentCard from './MonumentCard'; // Assurez-vous que le chemin est correct
import "../css/Cart.css";

const Cart = () => {
  // Exemple de données de monuments. Assurez-vous que ces données existent dans votre état ou votre contexte.
  const monumentData = [
    { id: 1, name: 'Monument A', user_rating: 4 },
    { id: 2, name: 'Monument B', user_rating: 3 },
    { id: 3, name: 'Monument C', user_rating: 5 },
  ];

  // Vérification pour éviter les erreurs si les données ne sont pas définies
  if (!monumentData || monumentData.length === 0) {
    return <div>Le panier est vide</div>;
  }

  return (
    <div className="cart-overlay">
      <div className="cart-content">
        <h2 className="cart-title">Votre Panier</h2>
        
        <div className="cart-body">
          <p>Votre panier est vide.</p>
          <p>Cela pourrait vous intéresser :</p>
          
          <div className="suggested-monuments">
            <div className="monument-cards-scroll">
              {monumentData.map((monument) => (
                <MonumentCard
                  key={monument.id}
                  monument={monument} // Vous vous assurez de passer une prop valide
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Cart;