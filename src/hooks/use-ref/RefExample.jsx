import { useEffect, useRef, useState } from "react";

const RefExample = () => {
  const [count, setCount] = useState(0);

  const inputRef = useRef();

  const previousRef = useRef(0);

  useEffect(() => {
    previousRef.current = count;
  }, [count]);

  const saveText = () => {
    console.log(inputRef.current.value);
  };
  return (
    <div>
      {/* <input type="text" ref={inputRef} />
      <button onClick={saveText}>Save</button> */}
      <p>Count: {count}</p>
      <p>Previous State: {previousRef.current}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Add</button>
      <button onClick={() => setCount((prev) => prev - 1)}>Sub</button>
      <button onClick={() => setCount((prev) => prev * prev)}>Multiply</button>
    </div>
  );
};

export default RefExample;
