import React from 'react'

const User = ({ name, role, isOnline, isPremium }) => {
  return (
    <div
      style={{
        border: "2px solid black",
        padding: "20px",
        margin: "20px",
        borderRadius: "10px",
        width: "300px",
        boxShadow: "0px 0px 10px gray",
      }}
    >
      <h1>{name}</h1>

      <h3>{role}</h3>

      <p>
        {
          isOnline
          ? "🟢 Online"
          : "🔴 Offline"
        }
      </p>

      {
        isPremium &&
        <p>⭐ Premium User</p>
      }
    </div>
  )
}

export default User