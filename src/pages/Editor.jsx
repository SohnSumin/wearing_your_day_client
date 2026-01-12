import Header from "../components/Header";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import ClothesEditor from "../components/ClothesEditor";

const Editor = () => {
  const nav = useNavigate();
  return (
    <div>
      <Header
        leftChild={<Button text={"<"} onClick={() => nav(-1)} />}
        rightChild={<Button text={"HOME"} onClick={() => nav("/")} />}
      />
      <ClothesEditor />
    </div>
  );
};

export default Editor;
