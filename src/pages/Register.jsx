import RegisterComp from "../components/RegisterComp";
import Header from "../components/Header";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const nav = useNavigate();

  return (
    <div>
      <Header
        leftChild={<Button text={"<"} onClick={() => nav(-1)} />}
        rightChild={<Button text={"HOME"} onClick={() => nav("/")} />}
      />
      <RegisterComp />
    </div>
  );
};

export default Register;
