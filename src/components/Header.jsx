import "./Header.css";
import wydImg from "../assets/wyd.png";

const Header = ({ leftChild, rightChild }) => {
  return (
    <header className="Header">
      <div className="header_left">{leftChild}</div>
      <div className="header_center">
        <img className="logo-img" src={wydImg} alt="Logo" />
      </div>
      <div className="header_right">{rightChild}</div>
    </header>
  );
};

export default Header;
