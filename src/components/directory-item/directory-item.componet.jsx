import "./directory-item.styles.scss";
import { useNavigate } from "react-router-dom";

const DirectoryItem = ({ category }) => {
  const navigate = useNavigate();
  const { imageUrl, title, large } = category;
  console.log(imageUrl, title);

  const goToShopCategory = () => {
    navigate(`/shop/${title}`);
  };
  return (
    <div
      className={`directory-item-container ${large ? "large" : ""}`}
      onClick={goToShopCategory}
      style={{ cursor: "pointer" }}
    >
      <div
        className="background-image"
        style={{
          backgroundImage: `url(${imageUrl})`,
        }}
      />

      <div className="body">
        <h2>{title}</h2>
        <p>Shop Now</p>
      </div>
    </div>
  );
};

export default DirectoryItem;
