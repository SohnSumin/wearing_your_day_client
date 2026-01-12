import Header from "../components/Header";
import Button from "../components/Button";
import Closet from "../components/Closet";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { StateContext, DispatchContext } from "../App";

const MyCloset = () => {
  const nav = useNavigate();
  const { currentUser } = useContext(StateContext);
  const { setCurrentUser } = useContext(DispatchContext);
  if (!currentUser) {
    return (
      <div>
        <Header
          leftChild={<Button text={"등록"} onClick={() => nav(-1)} />}
          rightChild={<Button text={"HOME"} onClick={() => nav("/")} />}
        />
        <p>로그인 후 이용해주세요.</p>
      </div>
    );
  }

  const clothesArray = Object.entries(currentUser.clothes);
  return (
    <div>
      <Header
        leftChild={<Button text={"등록"} onClick={() => nav("/editor")} />}
        rightChild={<Button text={"HOME"} onClick={() => nav("/")} />}
      />
      <Closet />
    </div>
  );
};

export default MyCloset;
