import React from "react";
import { useState } from "react";

const Calc = () => {
  const [result, setResult] = useState("");
  const [isCalculated, setIsCalculated] = useState(false);
  const maxLength = 14;
  // const handleClick = (e) => {
  //   setResult(result.concat(e.target.value));
  // };
  // const handleClick = (e) => {
  //   setResult(result + e.target.value);
  // };
  const formatNumber = (value) => {
    if (value === "" || value === "Error") return value;

    // Do not format while typing an expression
    if (/[+\-*/]/.test(value)) return value;

    return Number(value).toLocaleString();
  };
  const handleClick = (e) => {
    const value = e.target.value;
    const isOperator = "+-*/".includes(value);

    // Block input if max length reached (except operators after calculation)
    if (!isCalculated && result.length >= maxLength) return;
    // After calculation:
    // - operator → continue calculation
    // - number → start fresh
    if (isCalculated) {
      if (isOperator) {
        setResult(result + value);
      } else {
        setResult(value);
      }
      setIsCalculated(false);
      return;
    }
    // Block operators at the start
    if ((result === "" || result === "0" || result === "00") && isOperator)
      return;

    // Prevent multiple leading zeros
    if (result === "0" && value === "0") return;
    if (result === "00" && value === "00") return;

    // Replace initial 0 with number or dot
    if (result === "0" || result === "00") {
      setResult(value);
      return;
    }

    setResult(result + value);
  };

  const calculate = () => {
    try {
      if (!result) return;
      const calcResult = eval(result).toString();
      setResult(calcResult.slice(0, maxLength));
      setIsCalculated(true);
    } catch {
      setResult("Error");
      setIsCalculated(true);
    }
  };
  // const calculate = () => {
  //   setResult(eval(result).toString());
  // };
  // onClick={(e) => setValue(eval(result))}

  const deleteNumber = (e) => {
    setResult(result.slice(0, -1));
  };

  const clearAll = () => {
    setResult("");
    setIsCalculated(false);
  };

  return (
    <div>
      <div className="w-96 m-auto p-4 bg-red-400 rounded-2xl">
        <div>
          <input
            className="w-[336px] text-right text-4xl p-4 m m-2 rounded-lg "
            type="text"
            value={formatNumber(result) || "0"}
            placeholder="0"
          />
        </div>
        <div>
          <div className="grid grid-cols-4 gap-2">
            <input
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
              type="button"
              value={1}
              onClick={handleClick}
              // onClick={(e) => {
              //   setResult(result.concat(e.target.value));
              // }}
              // onClick={(e) => setResult(result + e.target.value)}
            ></input>
            <button
              value="2"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              2
            </button>
            <button
              value="3"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              3
            </button>
            <button
              value="4"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              4
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <button
              value="5"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              5
            </button>
            <button
              value="6"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              6
            </button>
            <button
              value="7"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              7
            </button>
            <button
              value="8"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              8
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <button
              value="9"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              9
            </button>
            <button
              value="0"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              0
            </button>
            <button
              value="00"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              00
            </button>
            <button
              value="."
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              .
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <button
              value="+"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              +
            </button>
            <button
              value="-"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              -
            </button>
            <button
              value="*"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              *
            </button>
            <button
              value="/"
              onClick={handleClick}
              className="p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              /
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <button
              className="p-4 m-2 bg-white text-2xl text-center rounded-lg hover:bg-red-700 hover:text-white"
              value="AC"
              onClick={clearAll}
            >
              AC
            </button>
            <button
              value="DEL"
              onClick={deleteNumber}
              className="p-4 m-2 bg-white text-2xl text-center rounded-lg hover:bg-red-700 hover:text-white"
            >
              DEL
            </button>
            <button
              value="="
              onClick={calculate}
              className="col-span-2 p-5 m-2 bg-white text-2xl rounded-lg hover:bg-red-700 hover:text-white"
            >
              =
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calc;
