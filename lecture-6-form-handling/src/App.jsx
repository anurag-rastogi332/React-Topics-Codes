import React from 'react'
import { useState } from 'react'

const App = () => {

  const [formData, setFormData] =
    useState({

      name: "",
      email: "",
      password: "",
    });

     // Handle Inputs
  function handleChange(event) {

    const { name, value } = event.target;

    setFormData({
      ...formData,

      [name]: value,
    });
  }

   // Submit
  function handleSubmit(event) {

    event.preventDefault();

    console.log(formData);
  }



  return (
     <div>

      <form onSubmit={handleSubmit}>

        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Enter Name"

          value={formData.name}

          onChange={handleChange}
        />

        <br /><br />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Enter Email"

          value={formData.email}

          onChange={handleChange}
        />

        <br /><br />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Enter Password"

          value={formData.password}

          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Submit
        </button>

      </form>

    </div>
  )
}

export default App