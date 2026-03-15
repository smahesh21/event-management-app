import React from "react";
import { useDataHook } from "../hooks/useDataHook";
import { useDebounce } from "../hooks/useDebounce";

const PageOne = () => {
  const timer = useDataHook();
  const [userInput, setUserInput] = React.useState("");
  const debouncedInput = useDebounce(userInput, 5000);
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "90vh",
      }}
    >
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <h1>Page One</h1>
          {debouncedInput && (
            <span style={{ fontSize: "16px", color: "blue" }}>
              {debouncedInput}
            </span>
          )}
          <span>{timer}</span>
        </div>
        <div>
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            style={{
              height: "32px",
              width: "200px",
              borderRadius: "6px",
              border: "1px solid gray",
              outline: "none",
              padding: "4px",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default PageOne;
