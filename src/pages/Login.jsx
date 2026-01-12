import { Navigate, useNavigate } from "react-router-dom";
import LoginComp from "../components/LoginComp";
import Header from "../components/Header";
import Button from "../components/Button";

const Login = () => {
  const nav = useNavigate();
  return (
    <div>
      <Header
        leftChild={<Button text={"<"} onClick={() => nav(-1)} />}
        rightChild={<Button text={"HOME"} onClick={() => nav("/")} />}
      />
      <LoginComp />
    </div>
  );
};

export default Login;
