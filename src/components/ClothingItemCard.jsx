import "./ClothingItemCard.css";

const ClotingItemCard = ({
  category,
  image,
  clothesName,
  maker,
  size,
  season,
  clothesStyle,
}) => {
  return (
    <div className="clothing-card">
      <p className="category">{category}</p>
      <img src={image} alt={clothesName} className="clothing-image" />
      <p className="name">{clothesName}</p>
      <div className="info">
        {maker} | {size} | {clothesStyle}
      </div>
      <div className="info">
        {Array.isArray(season) ? season.join(", ") : season}
      </div>
    </div>
  );
};

export default ClotingItemCard;
