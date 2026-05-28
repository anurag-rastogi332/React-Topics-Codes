import React from 'react'

const SearchBox = ({
  city,
  setCity,
  getWeather
}) => {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) =>
          setCity(e.target.value)
        }
      />

      <button onClick={getWeather}>
        Search
      </button>
    </div>
  )
}

export default SearchBox