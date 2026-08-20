import StateExample from "./hooks/use-state/StateExample.jsx";
import ContextExample from "./hooks/use-context/ContextExample.jsx";
import RefExample from "./hooks/use-ref/RefExample.jsx";
import CallbackExample from "./hooks/use-callback/CallbackExample.jsx";
import { ReducerExmaple } from "./hooks/use-Reducer/ReducerExamle.jsx";
import "./App.css";

function App() {
  console.log("1) app - render");
  return (
    <div>
      <CallbackExample />
    </div>
  );
}

export default App;
