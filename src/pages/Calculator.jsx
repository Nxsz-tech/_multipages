import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Calculator() {
  const [screen, setScreen] = useState("0");
  const [operator, setOperator] = useState("?");
  const [state, setState] = useState("S0");
  const [firstOperand, setFirstOperand] = useState(null);

  const getBtnClass = (btn) => {
    if (operator === btn) return "btn btn-warning w-100";
    return "btn btn-success w-100";
  };

  const numberClicked = (number) => {
    if (state === "S0") {
      setScreen(number.toString());
      setState("S1");
    } else if (state === "S1") {
      if (screen.length < 9) setScreen(screen + number.toString());
    } else if (state === "S2") {
      setScreen(number.toString());
      setState("S3");
    } else if (state === "S3") {
      if (screen.length < 9) setScreen(screen + number.toString());
    }
  };

  const operatorClicked = (_operator) => {
    if (state === "S1") {
      setOperator(_operator);
      setFirstOperand(parseFloat(screen));
      setState("S2");
    } else if (state === "S3") {
      const result = calculate(firstOperand, parseFloat(screen), operator);
      setScreen(result.toString());
      setFirstOperand(result);
      setOperator(_operator);
      setState("S2");
    }
  };

  const equalClicked = () => {
    if (state === "S3" && operator !== "?" && firstOperand !== null) {
      const result = calculate(firstOperand, parseFloat(screen), operator);
      setScreen(result.toString().substring(0, 9));
      setOperator("?");
      setState("S1");
      setFirstOperand(null);
    }
  };

  const CeClicked = () => {
    setScreen("0");
    setOperator("?");
    setState("S0");
    setFirstOperand(null);
  };

  const calculate = (num1, num2, op) => {
    let result = 0;
    if (op === "+") result = num1 + num2;
    else if (op === "-") result = num1 - num2;
    return Math.round(result * 1e9) / 1e9;
  };

  const checkKeyboard = (event) => {
    if (event.key >= "0" && event.key <= "9") {
      numberClicked(Number(event.key));
    } else if (event.key === "+" || event.key === "-") {
      operatorClicked(event.key);
    } else if (event.key === "=" || event.key === "Enter") {
      equalClicked();
    } else if (event.key === "Escape") {
      CeClicked();
    }
  };

  useEffect(() => {
    document.addEventListener("keydown", checkKeyboard);
    return () => document.removeEventListener("keydown", checkKeyboard);
  });

  return (
    <div className="container d-flex flex-column align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-lg p-3" style={{ width: "300px" }}>
        <div
          id="screen"
          className="form-control text-end fs-3 fw-bold mb-3 bg-light"
          readOnly
        >
          {screen}
        </div>

        {[[7, 8, 9], [4, 5, 6], [1, 2, 3]].map((row, i) => (
          <div key={i} className="row g-2 mb-2">
            {row.map((n) => (
              <div key={n} className="col-4">
                <button
                  onClick={() => numberClicked(n)}
                  className="btn btn-primary w-100"
                >
                  {n}
                </button>
              </div>
            ))}
          </div>
        ))}

        <div className="row g-2 mb-3">
          <div className="col-4">
            <button
              onClick={() => numberClicked(0)}
              className="btn btn-primary w-100"
            >
              0
            </button>
          </div>
          <div className="col-4">
            <button onClick={CeClicked} className="btn btn-danger w-100">
              CE
            </button>
          </div>
          <div className="col-4">
            <button onClick={equalClicked} className="btn btn-dark w-100">
              =
            </button>
          </div>
        </div>

        <div className="row g-2">
          <div className="col-6">
            <button
              id="plus"
              onClick={() => operatorClicked("+")}
              className={getBtnClass("+")}
            >
              +
            </button>
          </div>
          <div className="col-6">
            <button
              id="minus"
              onClick={() => operatorClicked("-")}
              className={getBtnClass("-")}
            >
              −
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
