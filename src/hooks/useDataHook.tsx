import React from "react";

export const useDataHook = () => {
  const [timer, setTimer] = React.useState<number>(0);

  React.useEffect(() => {
    const intervalId = setInterval(() => {
      setTimer((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return timer;
};
