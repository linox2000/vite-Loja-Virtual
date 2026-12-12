import "./cart-dropdown.styles.scss";
import { useContext } from "react";
import { CartContext } from "../../context/cart.context";
import CartItem from "../cart-item/cart-item.component";

const CartDropdown = () => {
  const { cartItems } = useContext(CartContext);
  console.log("DROP", cartItems);
  return (
    <div className="cart-dropdown-container">
      <div className="cart-items">
        {cartItems.map((cartItem) => (
          <CartItem key={cartItem.id} cartItem={cartItem} />
        ))}
      </div>
      {cartItems.length === 0 && <p className="empty-message">Carrinho Vazio</p>}
      <button>Adicionar ao Carrinho</button>
    </div>
  );
};
export default CartDropdown;
