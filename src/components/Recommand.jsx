import "./Recommand.css";
import Button from "./Button";
import Situation from "./Situation";
import RecommendationResult from "./RecommandationResult";
import { useState } from "react";
import { situationToStyle } from "../util/constant";

const situationMap = {
  promise: "사소한 약속",
  date: "데이트",
  school: "등교",
  wedding: "결혼식",
  interview: "면접",
  family: "가족모임",
  work: "출근",
  gym: "헬스장",
  running: "러닝",
};

const Recommand = ({ maxTemp, currentUser }) => {
  const [selectedId, setSelectedId] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [recommendedItems, setRecommendedItems] = useState([]);

  const temperatureToSeason = (temp) => {
    if (temp >= 20) return "여름";
    if (temp <= 5) return "겨울";
    return ["봄", "가을"];
  };

  const getRecommendation = ({ clothes, situation, maxTemp }) => {
    const targetStyles = situationToStyle[situation];
    const targetSeasons = temperatureToSeason(maxTemp);

    const seasonMatch = (itemSeason) => {
      if (Array.isArray(targetSeasons)) {
        return itemSeason.some((s) => targetSeasons.includes(s));
      }
      return itemSeason.includes(targetSeasons);
    };

    const filtered = Object.values(clothes).filter(
      (item) =>
        targetStyles.includes(item.clothesStyle) && seasonMatch(item.season)
    );

    const pickRandom = (category) => {
      const candidates = filtered.filter((item) => item.category === category);
      if (candidates.length === 0) return null;
      return candidates[Math.floor(Math.random() * candidates.length)];
    };

    const categories = ["Outer", "Top", "Bottom", "Shoes"];
    return categories.map((cat) => pickRandom(cat)).filter(Boolean);
  };

  const handleSituationClick = (id) => {
    setSelectedId(id);
    setShowResult(false);
  };

  const handleRecommandClick = () => {
    if (!selectedId) return;

    const situationName = situationMap[selectedId];
    const items = getRecommendation({
      clothes: currentUser.clothes,
      situation: situationName,
      maxTemp: maxTemp,
    });
    setRecommendedItems(items);
    setShowResult(true);
  };

  return (
    <div className="recommand">
      <div className="situation_list">
        <div className="text">어떤 상황의 옷이 필요하신가요?</div>
        <div className="situations">
          <Situation
            situationId={"promise"}
            situationName={"사소한 약속"}
            isSelected={selectedId === "promise"}
            onClick={handleSituationClick}
          />
          <Situation
            situationId={"date"}
            situationName={"데이트"}
            isSelected={selectedId === "date"}
            onClick={handleSituationClick}
          />
          <Situation
            situationId={"school"}
            situationName={"등교"}
            isSelected={selectedId === "school"}
            onClick={handleSituationClick}
          />
        </div>

        <div className="situations">
          <Situation
            situationId={"wedding"}
            situationName={"결혼식"}
            isSelected={selectedId === "wedding"}
            onClick={handleSituationClick}
          />
          <Situation
            situationId={"interview"}
            situationName={"면접"}
            isSelected={selectedId === "interview"}
            onClick={handleSituationClick}
          />
          <Situation
            situationId={"family"}
            situationName={"가족모임"}
            isSelected={selectedId === "family"}
            onClick={handleSituationClick}
          />
          <Situation
            situationId={"work"}
            situationName={"출근"}
            isSelected={selectedId === "work"}
            onClick={handleSituationClick}
          />
        </div>

        <div className="situations">
          <Situation
            situationId={"gym"}
            situationName={"헬스장"}
            isSelected={selectedId === "gym"}
            onClick={handleSituationClick}
          />
          <Situation
            situationId={"running"}
            situationName={"러닝"}
            isSelected={selectedId === "running"}
            onClick={handleSituationClick}
          />
        </div>
      </div>
      <Button text={"추천"} onClick={handleRecommandClick} />
      {showResult && <RecommendationResult items={recommendedItems} />}
    </div>
  );
};

export default Recommand;
