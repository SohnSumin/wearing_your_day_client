import { useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import { StateContext, DispatchContext } from "../App";
import Header from "../components/Header";
import Button from "../components/Button";
import Weather from "../components/Weather";
import Recommand from "../components/Recommand";

const Home = () => {
  const nav = useNavigate();
  const { users, currentUser } = useContext(StateContext);
  const { onCreateUser, setCurrentUser } = useContext(DispatchContext);

  const [forecastTemp, setForecastTemp] = useState({ max: null, min: null });

  const handleAuthClick = () => {
    if (currentUser) {
      setCurrentUser(null);
      localStorage.removeItem("currentUser");
      alert("로그아웃 되었습니다.");
    } else {
      nav("/login");
    }
  };

  return (
    <div>
      <Header
        leftChild={
          <Button
            text={currentUser ? "Logout" : "Login"}
            onClick={handleAuthClick}
          />
        }
        rightChild={<Button text={"MY"} onClick={() => nav("myinfo")} />}
      />
      <Weather forecastTemp={forecastTemp} setForecastTemp={setForecastTemp} />
      <Recommand maxTemp={forecastTemp.max} currentUser={currentUser} />
    </div>
  );
};

export default Home;
