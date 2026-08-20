import { useState, createContext, useContext } from "react";

const GlobalContext = createContext(null);

const ContextExample = () => {
  const [isToggle, setIsToggle] = useState(false);
  return (
    <GlobalContext.Provider value={{ isToggle, setIsToggle }}>
      <div>
        <h1>Parent Component </h1>
        <ChildToggle />
        <ChildDisplay />
      </div>
    </GlobalContext.Provider>
  );
};

export default ContextExample;

const ChildToggle = () => {
  const { setIsToggle } = useContext(GlobalContext);
  return (
    <>
      <div>
        <button onClick={() => setIsToggle((prev) => !prev)}>Toggle</button>
      </div>
    </>
  );
};

const ChildDisplay = () => {
  const { isToggle } = useContext(GlobalContext);
  return (
    <>
      <div>
        <p>Current state: {isToggle ? "No" : "Yes"}</p>
      </div>
    </>
  );
};
