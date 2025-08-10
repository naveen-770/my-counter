/* eslint-disable @typescript-eslint/no-unused-vars */

import { useState } from "react";

const useCounter = () => {
  const [counter, setCounter] = useState<number>(0);

  const increment = () => setCounter((prev) => prev + 1);
  const decrement = () => setCounter((prev) => prev - 1);
  const reset = () => setCounter(0);

  return { counter, increment, decrement, reset };
};

export default useCounter;
