import React from "react";
import { useDataHook } from "../hooks/useDataHook";

const PageTwo = () => {
  const timer = useDataHook();
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "90vh",
        gap: "12px",
      }}
    >
      <h1 style={{ fontSize: "16px" }}>Page two</h1>{" "}
      <span style={{ fontSize: "18px", color: "green" }}>{timer}</span>
    </div>
  );
};

export default PageTwo;
