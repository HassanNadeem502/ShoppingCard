import { useContext } from "react";
import { CartContext } from "../CartProvider";

function Card() {
  const { cart } = useContext(CartContext);

  console.log(cart);
  return (
    <div>
      <h1>My Card</h1>

      {cart.length === 0 ? (
        <h2>Card is Empty</h2>
      ) : (
        cart.map((item) => (
          <div key={item.id}>
            <h3>{item.title}</h3>
            <p>Price: ${item.price}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Card;
