import "./RegisterComp.css";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { StateContext, DispatchContext } from "../App";
import Button from "./Button";

const RegisterComp = () => {
  const { onCreateUser, setCurrentUser } = useContext(DispatchContext);
  const nav = useNavigate();

  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [birth, setBirth] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [style, setStyle] = useState("");

  const handleRegister = () => {
    if (!id || !password || !name) {
      alert("필수 항목을 입력하세요.");
      return;
    }

    onCreateUser(id, password, name, gender, birth, weight, height, style);
    alert("회원가입 완료!");
    nav("/login");
  };

  return (
    <div className="register-container">
      <form
        className="register-form"
        onSubmit={(e) => {
          e.preventDefault(); // 새로고침 방지
          handleRegister();
        }}>
        <div className="row name-gender">
          <input
            type="text"
            placeholder="이름 입력"
            className="input-register"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="gender-option">
            <input
              type="radio"
              name="gender"
              value="남"
              checked={gender === "남"}
              onChange={(e) => setGender(e.target.value)}
            />
            남
          </label>
          <label className="gender-option">
            <input
              type="radio"
              name="gender"
              value="여"
              checked={gender === "여"}
              onChange={(e) => setGender(e.target.value)}
            />
            여
          </label>
        </div>

        <input
          type="text"
          placeholder="생년월일 ( YYYYMMDD )"
          className="input-register"
          value={birth}
          onChange={(e) => setBirth(e.target.value)}
        />
        <input
          type="text"
          placeholder="아이디 입력( 6 ~ 20자 )"
          className="input-register"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <input
          type="password"
          placeholder="비밀번호 입력( 8 ~ 20자 )"
          className="input-register"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="row weight-height">
          <input
            type="text"
            placeholder="몸무게 입력 (kg)"
            className="input weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
          <input
            type="text"
            placeholder="키 입력 (cm)"
            className="input height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <div className="style-form">
          <div>선호하는 스타일</div>
          {["포멀", "캐주얼", "스트릿", "스포츠"].map((s) => (
            <label className="style-option" key={s}>
              <input
                type="radio"
                name="style"
                value={s}
                checked={style === s}
                onChange={(e) => setStyle(e.target.value)}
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

export default RegisterComp;
