import { useState } from "react";

function App() {

  // useState
  const [count, setCount] = useState(0);

  const [message, setMessage] =
    useState("Hover on buttons");

  // Increase Function
  function increaseCount() {
    setCount(count + 1);
  }

  // Decrease Function
  function decreaseCount() {
    setCount(count - 1);
  }

  // Reset Function
  function resetCount() {
    setCount(0);
  }

  // Hover Event
  function handleHover(text) {
    setMessage(text);
  }

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial",
      }}
    >
      <h1>React Counter App 🚀</h1>

      {/* Dynamic Counter */}
      <h2
        style={{
          color:
            count >= 0
              ? "green"
              : "red",
        }}
      >
        Count : {count}
      </h2>

      {/* Hover Message */}
      <p>{message}</p>

      {/* Increase Button */}
      <button
        onClick={increaseCount}
        onMouseOver={() =>
          handleHover("Increase Count")
        }
        style={{
          padding: "10px 20px",
          margin: "10px",
          backgroundColor: "green",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Increase
      </button>

      {/* Decrease Button */}
      <button
        onClick={decreaseCount}
        onMouseOver={() =>
          handleHover("Decrease Count")
        }
        style={{
          padding: "10px 20px",
          margin: "10px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Decrease
      </button>

      {/* Reset Button */}
      <button
        onClick={resetCount}
        onMouseOver={() =>
          handleHover("Reset Counter")
        }
        style={{
          padding: "10px 20px",
          margin: "10px",
          backgroundColor: "black",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Reset
      </button>

      {/* Conditional Rendering */}
      <h3>
        {
          count > 10
          ? "🔥 High Count"
          : "🙂 Normal Count"
        }
      </h3>
    </div>
  );
}

export default App;