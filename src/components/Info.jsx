import Button from "./Button";
import "./Info.css";
import { Navigate, useNavigate } from "react-router-dom";

const Info = () => {
  const nav = useNavigate();

  return (
    <div className="button-section">
      <Button text={"MY 개인정보"} />
      <Button text={"MY 옷 개인정보"} onClick={() => nav("/mycloset")} />
      <Button text={"MY 이전 추천 정보"} />
    </div>
  );
};

export default Info;
