import "./Situation.css";

const Situation = ({ situationId, situationName, isSelected, onClick }) => {
  return (
    <div
      onClick={() => onClick(situationId)}
      className={`situation ${isSelected ? `situation_on_selected` : ""}`}>
      {situationName}
    </div>
  );
};

export default Situation;
