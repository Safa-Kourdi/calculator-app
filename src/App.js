import "./App.css";
import { useState, useReducer } from "react";
import resultReduser from "./reduser/resultReduser";

function App() {
  const [firstNumberInput, setFirstNumberInput] = useState(null);
  const [secondNumberInput, setSecondNumberInput] = useState(null);

  const [result2, dispatch] = useReducer(resultReduser, 0);

  // EVENT HANDLERS
  function handleSumClick() {
    dispatch({
      type: "added",
      payload: {
        firstNumber: firstNumberInput,
        secondNumber: secondNumberInput,
      },
    });
    setFirstNumberInput("");
    setSecondNumberInput("");
  }

  function handleSubClick() {
    dispatch({
      type: "subtracted",
      payload: {
        firstNumber: firstNumberInput,
        secondNumber: secondNumberInput,
      },
    });
    setFirstNumberInput("");
    setSecondNumberInput("");
  }

  function handleMultClick() {
    dispatch({
      type: "multiplied",
      payload: {
        firstNumber: firstNumberInput,
        secondNumber: secondNumberInput,
      },
    });
    setFirstNumberInput("");
    setSecondNumberInput("");
  }

  function handleDivClick() {
    dispatch({
      type: "divided",
      payload: {
        firstNumber: firstNumberInput,
        secondNumber: secondNumberInput,
      },
    });
    setFirstNumberInput("");
    setSecondNumberInput("");
  }

  return (
    <div className="calculator">
      <h1 className="title">Simple Calculator</h1>

      {/* INPUTS */}
      <div className="inputs">
        <div>
          <label>First Number :</label>
          <input
            type="number"
            value={firstNumberInput || ""}
            onChange={(e) => setFirstNumberInput(e.target.value)}
          />
        </div>

        <div>
          <label>Second Number :</label>
          <input
            type="number"
            value={secondNumberInput || ""}
            onChange={(e) => setSecondNumberInput(e.target.value)}
          />
        </div>
      </div>

      {/* BUTTONS */}
      <div className="buttons-wrapper">
        <div className="buttons-row">
          <button onClick={handleSumClick}>Sum</button>
          <button onClick={handleSubClick}>Subtract</button>
        </div>
        <div className="buttons-row">
          <button onClick={handleMultClick}>Multiply</button>
          <button onClick={handleDivClick}>Divide</button>
        </div>
      </div>

      {/* RESULTS */}
      <div className="results-box">
        <h3>Result :</h3>
        <p>{result2}</p>
      </div>
    </div>
  );
}

export default App;
