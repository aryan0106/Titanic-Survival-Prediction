import React, { useState } from "react";

export default function App() {
  const [input, setInput] = useState({
    pclass: 3,
    sex: "male",
    age: 22,
    sibsp: 0,
    parch: 0,
    fare: 7.25,
    embarked: "S",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]:
        name === "age" || name === "fare"
          ? parseFloat(value)
          : name === "pclass" || name === "sibsp" || name === "parch"
          ? parseInt(value, 10)
          : value,
    }));
  };

  const predict = () => {
    // Simple heuristic model for demo purposes
    let score = 0;
    score += input.sex === "female" ? 0.4 : -0.4;
    score += input.pclass === 1 ? 0.3 : input.pclass === 2 ? 0.1 : -0.2;
    score += input.age < 12 ? 0.2 : 0;
    score += input.fare > 50 ? 0.1 : 0;
    const probability = Math.min(Math.max(score + 0.5, 0), 1);
    setResult({
      survived: probability > 0.5,
      probability: probability.toFixed(2),
    });
  };

  const style = {
    container: {
      fontFamily: "system-ui, -apple-system, sans-serif",
      maxWidth: "520px",
      margin: "2.5rem auto",
      padding: "2rem",
      background: "#1e293b",
      color: "#f8fafc",
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.3)",
      borderRadius: "16px",
      border: "1px solid #334155",
    },
    header: {
      marginBottom: "1.5rem",
      fontSize: "1.5rem",
      fontWeight: "700",
      color: "#38bdf8",
      borderBottom: "2px solid #334155",
      paddingBottom: "0.75rem",
    },
    label: {
      display: "block",
      marginBottom: "1rem",
      fontSize: "0.9rem",
      fontWeight: "500",
      color: "#cbd5e1",
    },
    input: {
      marginTop: "0.35rem",
      padding: "0.6rem 0.75rem",
      width: "100%",
      background: "#0f172a",
      border: "1px solid #475569",
      borderRadius: "8px",
      color: "#f8fafc",
      fontSize: "1rem",
      boxSizing: "border-box",
      outline: "none",
    },
    button: {
      width: "100%",
      marginTop: "0.5rem",
      padding: "0.75rem 1rem",
      background: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      fontSize: "1rem",
      fontWeight: "600",
      cursor: "pointer",
      boxShadow: "0 4px 12px rgba(14, 165, 233, 0.3)",
      transition: "opacity 0.2s",
    },
    result: {
      marginTop: "1.5rem",
      padding: "1rem",
      background: "#0f172a",
      border: "1px solid #0ea5e9",
      borderRadius: "8px",
      color: "#f8fafc",
    },
    survivedYes: {
      color: "#4ade80",
      fontWeight: "bold",
    },
    survivedNo: {
      color: "#f87171",
      fontWeight: "bold",
    }
  };

  return (
    <div style={style.container}>
      <h2 style={style.header}>🚢 Titanic Survival Predictor</h2>
      <label style={style.label}>
        Passenger Class:
        <select
          name="pclass"
          value={input.pclass}
          onChange={handleChange}
          style={style.input}
        >
          <option value={1}>1 (First)</option>
          <option value={2}>2 (Second)</option>
          <option value={3}>3 (Third)</option>
        </select>
      </label>
      <label style={style.label}>
        Sex:
        <select
          name="sex"
          value={input.sex}
          onChange={handleChange}
          style={style.input}
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </label>
      <label style={style.label}>
        Age:
        <input
          type="number"
          name="age"
          value={input.age}
          onChange={handleChange}
          style={style.input}
        />
      </label>
      <label style={style.label}>
        SibSp (Siblings/Spouses):
        <input
          type="number"
          name="sibsp"
          value={input.sibsp}
          onChange={handleChange}
          style={style.input}
        />
      </label>
      <label style={style.label}>
        Parch (Parents/Children):
        <input
          type="number"
          name="parch"
          value={input.parch}
          onChange={handleChange}
          style={style.input}
        />
      </label>
      <label style={style.label}>
        Fare:
        <input
          type="number"
          step="0.01"
          name="fare"
          value={input.fare}
          onChange={handleChange}
          style={style.input}
        />
      </label>
      <label style={style.label}>
        Embarked:
        <select
          name="embarked"
          value={input.embarked}
          onChange={handleChange}
          style={style.input}
        >
          <option value="C">C (Cherbourg)</option>
          <option value="Q">Q (Queenstown)</option>
          <option value="S">S (Southampton)</option>
        </select>
      </label>
      <button onClick={predict} style={style.button}>
        Calculate Probability
      </button>
      {result && (
        <div style={style.result}>
          <div>
            <strong>Survived:</strong> <span style={result.survived ? style.survivedYes : style.survivedNo}>{result.survived ? "Yes" : "No"}</span>
          </div>
          <div style={{ marginTop: "0.5rem" }}>
            <strong>Survival Probability:</strong> {(result.probability * 100).toFixed(0)}%
          </div>
        </div>
      )}
    </div>
  );
}