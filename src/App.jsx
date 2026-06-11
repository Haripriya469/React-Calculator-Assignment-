import { useState } from "react";
import "./App.css";

function App() {
  const [value, setValue] = useState("");

  const handleClick = (val) => {
    setValue(value + val);
  };

  const calculate = () => {
    try {
      setValue(eval(value).toString());
    } catch {
      setValue("Error");
    }
  };

  const clear = () => {
    setValue("");
  };
const percent = () => {
  setValue((parseFloat(value) / 100).toString());
};

const plusMinus = () => {
  setValue((parseFloat(value) * -1).toString());
};
  return (
    <div className="calculator">
      <input type="text" value={value} readOnly className="display" />
      <div className="buttons">
        <button onClick={clear}>AC</button>
        <button onClick={plusMinus}>+/-</button>
        <button onClick={percent}>%</button>
        <button className="operator" onClick={() => handleClick("/")}>÷</button>

        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button className="operator" onClick={() => handleClick("*")}>×</button>

        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button className="operator" onClick={() => handleClick("-")}>-</button>

        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button className="operator" onClick={() => handleClick("+")}>+</button>

        <button className="zero" onClick={() => handleClick("0")}>0</button>
        <button onClick={() => handleClick(".")}>.</button>
        <button className="operator" onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default App;