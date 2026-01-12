import Header from "../components/Header";
import Info from "../components/Info";
import Button from "../components/Button";
import { Navigate, useNavigate } from "react-router-dom";

const MyInfo = () => {
  const nav = useNavigate();

  return (
    <div>
      <Header leftChild={<Button text={"<"} onClick={() => nav(-1)} />} />
      <Info />
    </div>
  );
};

export default MyInfo;
