function Hero() {
  const name = "Anurag";
  const course = "React.js";

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        background:"blue",
        
      }}
    >
      <h1>Hello {name} 👋</h1>

      <h2>Welcome to {course}</h2>

      <p>
        This is my first React practical project.
      </p>

      <button
        style={{
          padding: "10px 20px",
          backgroundColor: "blue",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Explore More
      </button>
    </div>
  );
}

export default Hero;