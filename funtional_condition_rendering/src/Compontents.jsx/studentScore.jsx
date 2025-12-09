import React from "react";

function S_Score(props) {
  const { name, score } = props;

  const scoreStyle = {
    color: score >= 50 ? "green" : "red",
  };

  return (
    <div >
      <p >
        {name} — <p style={scoreStyle}>{score} {score >= 50 ? "green" : "red"}</p>
      </p>
    </div>
  );
}

export default S_Score;
