import "./product-card.styles.scss";
import { useContext } from "react";
import { CartContext } from "../../context/cart.context";

const ProductCard = ({ products }) => {
  const { addItemToCart } = useContext(CartContext);

  const addProducttoCart = () => addItemToCart(products);

  const { name, imageUrl, price } = products;
  return (
    <div className="product-card-container">
      <img src={imageUrl} alt={`${name}`} />
      <div className="footer">
        <span>{name}</span>
        <span> ${price}</span>
      </div>
      <button onClick={addProducttoCart}>Add To Cart</button>
    </div>
  );
};

export default ProductCard;
