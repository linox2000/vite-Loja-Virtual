import "./cart-icon.styles.scss";
import Shop_bag from "../../assets/shopping-bag.svg";
import { useContext } from "react";
import { CartContext } from "../../context/cart.context";

const CartIcon = () => {
  const { isCartOpen, setIsCartOpen,cartCount } = useContext(CartContext);

  const toogleCartOpen = ()=>setIsCartOpen(!isCartOpen);
  return (
    <div className="cart-icon-container " onClick={toogleCartOpen}>
      <img className="shopping-icon" src={Shop_bag} />
      <span className="item-count">{cartCount}</span>
    </div>
  );
};

export default CartIcon;
