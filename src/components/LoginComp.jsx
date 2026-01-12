import "./LoginComp.css";
import { Navigate, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { StateContext, DispatchContext } from "../App";
import Button from "./Button";

const LoginComp = () => {
  const nav = useNavigate();
  const { users, currentUser } = useContext(StateContext);
  const { onCreateUser, setCurrentUser } = useContext(DispatchContext);

  const [inputId, setInputId] = useState("");
  const [inputPw, setInputPw] = useState("");

  const storedUsers = JSON.parse(localStorage.getItem("users"));

  const handleLogin = () => {
    const foundUser = users.find(
      (user) => user.id === inputId && user.password === inputPw
    );
    if (foundUser) {
      setCurrentUser(foundUser);
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      alert("로그인 성공!");
      nav("/");
    } else {
      alert("ID 또는 비밀번호가 틀렸습니다.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <input
          type="text"
          placeholder="ID"
          className="login-input"
          value={inputId}
          onChange={(e) => setInputId(e.target.value)}
        />
        <input
          type="password"
          placeholder="PASSWORD"
          className="login-input"
          value={inputPw}
          onChange={(e) => setInputPw(e.target.value)}
        />
        <Button text={"Login"} onClick={handleLogin} />
      </div>

      <div className="login-links">
        <span onClick={() => nav("/register")}>회원가입</span>
        <div className="divider">|</div>
        <div>ID 찾기</div>
        <div className="divider">|</div>
        <div>PASSWORD 찾기</div>
      </div>
    </div>
  );
};

export default LoginComp;
