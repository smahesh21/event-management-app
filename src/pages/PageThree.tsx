import React from "react";
import { useDataHook } from "../hooks/useDataHook";

const PageThree = () => {
  const timer = useDataHook();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "90vh",
      }}
    >
      Page Three <span>{timer}</span>
    </div>
  );
};

export default PageThree;
