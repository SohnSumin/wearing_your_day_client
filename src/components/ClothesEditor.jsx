import "./ClothesEditor.css";
import Button from "./Button";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { DispatchContext, StateContext } from "../App";

const ClothesEditor = () => {
  const { currentUser } = useContext(StateContext);
  const { setCurrentUser, dispatch } = useContext(DispatchContext);
  const nav = useNavigate();

  const [category, setCategory] = useState();
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");
  const [clothesName, setClothesName] = useState("");
  const [maker, setMaker] = useState("");
  const [season, setSeason] = useState([]);
  const [clothesStyle, setClothesStyle] = useState("");

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result); // Base64로 저장
    };
    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = () => {
    if (!clothesName || !clothesStyle || season.length === 0) {
      alert("필수 항목을 입력하세요.(이름 / 스타일)");
      return;
    }

    const newClothes = {
      category,
      image, // 이미지 경로 or 브라우저 url
      size,
      clothesName,
      maker,
      season,
      clothesStyle,
    };

    const updatedUser = {
      ...currentUser,
      clothes: {
        ...(currentUser.clothes || {}),
        [Date.now()]: newClothes,
      },
    };

    dispatch({
      type: "UPDATE_USER",
      users: updatedUser,
    });

    setCurrentUser(updatedUser);
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    const updatedUsers = {
      ...currentUser,
      clothes: {
        ...(currentUser.clothes || {}),
        [Date.now()]: newClothes,
      },
    };

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("등록 완료!");
    nav("/mycloset");
  };

  return (
    <div className="edit-container">
      <form
        className="edit-form"
        onSubmit={(e) => {
          e.preventDefault(); // 새로고침 방지
          handleEdit();
        }}>
        <div className="category-form">
          <div>카테고리</div>
          {["Outer", "Top", "Bottom", "Shoes"].map((s) => (
            <label className="category-option" key={s}>
              <input
                type="radio"
                name="category"
                value={s}
                checked={category === s}
                onChange={(e) => setCategory(e.target.value)}
              />
              {s}
            </label>
          ))}
        </div>
        <div className="image-size">
          <input
            type="file"
            className="input"
            accept="image/*"
            onChange={handleImageUpload}
          />
          <input
            type="text"
            placeholder="사이즈 입력"
            className="input"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          />
        </div>

        <div className="name-maker">
          <input
            type="text"
            placeholder="이름 입력"
            className="input"
            value={clothesName}
            onChange={(e) => setClothesName(e.target.value)}
          />

          <input
            type="text"
            placeholder="제조사 입력"
            className="input"
            value={maker}
            onChange={(e) => setMaker(e.target.value)}
          />
        </div>
        <div className="season-form">
          {["봄", "여름", "가을", "겨울"].map((s) => (
            <label className="season-option" key={s}>
              <input
                type="checkbox"
                value={s}
                checked={season.includes(s)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSeason([...season, s]);
                  } else {
                    setSeason(season.filter((v) => v !== s));
                  }
                }}
              />
              {s}
            </label>
          ))}
        </div>

        <div className="style-form">
          <div>사용되는 스타일</div>
          {["포멀", "캐주얼", "스트릿", "스포츠"].map((s) => (
            <label className="style-option" key={s}>
              <input
                type="radio"
                name="style"
                value={s}
                checked={clothesStyle === s}
                onChange={(e) => setClothesStyle(e.target.value)}
              />
              {s}
            </label>
          ))}
        </div>

        <Button text="완료" />
      </form>
    </div>
  );
};

export default ClothesEditor;
