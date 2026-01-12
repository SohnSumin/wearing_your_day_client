import "./RecommandationResult.css";

const RecommendationResult = ({ items }) => {
  return (
    <div className="recommendation-result">
      {items.map((item) => (
        <div key={item.category} className="recommendation-item">
          <div className="item-category">{item.category}</div>
          <img src={item.image} alt={item.clothesName} className="item-image" />
          <div className="item-name">{item.clothesName}</div>
          <div className="item-info">
            {item.maker} | {item.size}
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecommendationResult;
