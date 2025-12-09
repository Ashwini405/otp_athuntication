import React from "react";

function StudentList(props) {
  return (
    <ul style={{ listStyleType: "none", padding: 0 }}>
      {props.names.map((student, index) => (
        <li key={index}>- {student}</li>
      ))}
    </ul>
  );
}

export default StudentList;
