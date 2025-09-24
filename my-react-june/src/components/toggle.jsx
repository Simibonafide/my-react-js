import { useState } from "react";

function Toggle() {
  const [isShow, setIsShow] = useState(false);

  const isShowing = () => setIsShow(!isShow);
  return (
    <button onClick={isShowing} toggle={"welcome"}>
      {isShow ? "Show" : "Hide"}
    </button>
  );
}

export default Toggle;
