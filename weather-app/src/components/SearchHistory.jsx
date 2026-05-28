import React from 'react'

const SearchHistory = ({ history }) => {

  const hotCities = history.filter((city) => {
    return city.temp > 30
  })

  return (
    <div className="history-box">

      <h2>Recent Searches</h2>

      {
        history.map((city, index) => (
          <div
            key={index}
            className="history-item"
          >
            <h3>{city.name}</h3>
            <p>{city.temp}°C</p>
          </div>
        ))
      }

      <h2>🔥 Hot Cities</h2>

      {
        hotCities.map((city, index) => (
          <p key={index}>
            {city.name}
          </p>
        ))
      }

    </div>
  )
}

export default SearchHistory