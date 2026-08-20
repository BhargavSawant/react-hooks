import { useState, useMemo, useCallback } from "react";
import Sum from "./Sum";

const CallbackExample = () => {
  const [name, setName] = useState("");
  const [count, setCount] = useState(0);
  const [num, setNum] = useState(1000);

  const HelloName = () => {
    return `Hello ${name} !`;
  };

  console.log("2) counter - render");

  //   function calculatePrime() {
  //     let total = 0;
  //     if (num > 1) total++;

  //     for (let i = 3; i <= num; i++) {
  //       total++;
  //       for (let j = 2; j < i; j++) {
  //         if (i % j == 0) {
  //           total--;
  //           break;
  //         }
  //       }
  //     }
  //     console.log("4) Prime - render");
  //     return total;
  //   }

  const prime = useMemo(() => {
    let total = 0;
    if (num > 1) total++;

    for (let i = 3; i <= num; i++) {
      total++;
      for (let j = 2; j < i; j++) {
        if (i % j == 0) {
          total--;
          break;
        }
      }
    }
    console.log("4) Prime - render");
    return total;
  }, [num]);

  const handleClick = useCallback(() => {
    console.log("Handle click", count);
  }, [count]);

  return (
    <div>
      <input
        placeholder="Name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>{HelloName()}</p>
      <p>Count : {count}</p>
      <button onClick={() => setCount((prev) => prev - 1)}>Sub</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <button onClick={() => setCount((prev) => prev + 1)}>Add</button>
      <p>Number: {num}</p>
      <button onClick={() => setNum((prev) => prev + 100)}>Inc</button>
      <Sum number={num}></Sum>
      <p>Prime number: {prime}</p>
      <button onClick={handleClick}>Click</button>
    </div>
  );
};

export default CallbackExample;
