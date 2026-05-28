import { useState } from "react";

import Navbar from "./components/Navbar";
import DeveloperCard from "./components/DeveloperCard";

function App() {

  // Array of Objects
  const developers = [
    {
      id: 1,
      name: "Anurag",
      role: "Frontend Developer",
      image:
        "https://i.pravatar.cc/150?img=1",
      isOnline: true,
      isPremium: true,
    },

    {
      id: 2,
      name: "Rahul",
      role: "Backend Developer",
      image:
        "https://i.pravatar.cc/150?img=2",
      isOnline: false,
      isPremium: false,
    },

    {
      id: 3,
      name: "Aman",
      role: "UI/UX Designer",
      image:
        "https://i.pravatar.cc/150?img=3",
      isOnline: true,
      isPremium: false,
    },

    {
      id: 4,
      name: "Priya",
      role: "Full Stack Developer",
      image:
        "https://i.pravatar.cc/150?img=4",
      isOnline: true,
      isPremium: true,
    },
  ];

  // useState
  const [showOnlineOnly, setShowOnlineOnly] =
    useState(false);

  // Filter Logic
  const filteredDevelopers =
    showOnlineOnly
    ? developers.filter((dev) => dev.isOnline)
    : developers;

  return (
    <div
      style={{
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
      }}
    >
      {/* Navbar */}
      <Navbar />

      {/* Heading */}
      <h1
        style={{
          textAlign: "center",
          marginTop: "30px",
        }}
      >
        Our Developers 👨‍💻
      </h1>

      {/* Buttons */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        <button
          onClick={() =>
            setShowOnlineOnly(false)
          }

          style={{
            padding: "10px 20px",
            margin: "10px",
            cursor: "pointer",
          }}
        >
          Show All
        </button>

        <button
          onClick={() =>
            setShowOnlineOnly(true)
          }

          style={{
            padding: "10px 20px",
            margin: "10px",
            cursor: "pointer",
          }}
        >
          Show Online
        </button>
      </div>

      {/* map() */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {
          filteredDevelopers.map((dev) => (
            <DeveloperCard
              key={dev.id}

              name={dev.name}
              role={dev.role}
              image={dev.image}
              isOnline={dev.isOnline}
              isPremium={dev.isPremium}
            />
          ))
        }
      </div>
    </div>
  );
}

export default App;