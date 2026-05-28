import { useState } from "react";

function DeveloperCard({
  name,
  role,
  image,
  isOnline,
  isPremium,
}) {

  // useState
  const [likes, setLikes] = useState(0);

  const [message, setMessage] =
    useState("Hover on card");

  // Like Function
  function increaseLikes() {
    setLikes(likes + 1);
  }

  return (
    <div
      onMouseOver={() =>
        setMessage(`Viewing ${name}'s profile`)
      }

      style={{
        width: "280px",
        border:
          isPremium
          ? "3px solid gold"
          : "2px solid gray",

        borderRadius: "15px",
        padding: "20px",
        margin: "20px",
        boxShadow: "0px 0px 10px gray",
        textAlign: "center",
        backgroundColor: "white",
      }}
    >
      {/* Image */}
      <img
        src={image}
        alt={name}
        style={{
          width: "100px",
          height: "100px",
          borderRadius: "50%",
        }}
      />

      {/* Props */}
      <h2>{name}</h2>

      <h3>{role}</h3>

      {/* Conditional Rendering */}
      <p>
        {
          isOnline
          ? "🟢 Online"
          : "🔴 Offline"
        }
      </p>

      {/* && Operator */}
      {
        isPremium &&
        <p>⭐ Premium Developer</p>
      }

      {/* Hover Message */}
      <p>{message}</p>

      {/* Like Counter */}
      <h3>❤️ Likes: {likes}</h3>

      {/* Event */}
      <button
        onClick={increaseLikes}
        style={{
          padding: "10px 20px",
          backgroundColor: "#111",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Like Profile
      </button>
    </div>
  );
}

export default DeveloperCard;