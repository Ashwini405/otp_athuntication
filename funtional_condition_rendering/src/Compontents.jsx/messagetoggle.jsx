import React, { useState } from "react";

function MessageToggle() {
  const [show, setShow] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <button onClick={() => setShow(!show)}>
        Show / Hide Message
      </button>
      {show && <p>Welcome to React Hooks!</p>}
    </div>
  );
}

export default MessageToggle;
