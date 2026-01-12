import ClothingItemCard from "./ClothingItemCard";
import Button from "./Button";
import "./Closet.css";
import { useContext } from "react";
import { DispatchContext, StateContext } from "../App";

const Closet = () => {
  const { currentUser } = useContext(StateContext);
  const { onClearCloset } = useContext(DispatchContext);

  const clothesObj = currentUser?.clothes || {};
  const clothesList = Object.entries(clothesObj);

  const handleClear = () => {
    if (window.confirm("정말 전체 삭제하시겠습니까?")) {
      onClearCloset();
    }
  };

  return (
    <div className="closet-container">
      <div className="search-section">
        <input className="search-input" type="text" placeholder="🔍" />
      </div>
      <div className="card-grid">
        {clothesList.length === 0 ? (
          <div className="empty-closet">옷장이 비었습니다.</div>
        ) : (
          clothesList.map(([key, item]) => (
            <ClothingItemCard
              key={key}
              category={item.category || "기타"}
              image={item.image}
              clothesName={item.clothesName}
              maker={item.maker}
              size={item.size}
              season={item.season}
              clothesStyle={item.clothesStyle}
            />
          ))
        )}
      </div>
      <Button
        text={"전체 삭제"}
        className="all-delete"
        type={"NEGATIVE"}
        onClick={handleClear}
      />
    </div>
  );
};

export default Closet;
