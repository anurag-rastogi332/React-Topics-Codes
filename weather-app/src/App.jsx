import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import SearchHistory from "./components/SearchHistory";
import "./App.css";

function App() {

  const [city, setCity] = useState("Delhi");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  const API_KEY = "69fae77aa79503a7a1bf1355f2b98be1";

  async function getWeather() {

    try {

      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      // Error Handling
      if (data.cod !== 200) {
        setError(data.message);
        setLoading(false);
        return;
      }

      // Set Weather Data
      setWeatherData(data);

      // Search History
      setHistory((prev) => [
        ...prev,
        {
          name: data.name,
          temp: data.main.temp,
        },
      ]);

      setLoading(false);

    } catch (error) {

      setError("Something Went Wrong");
      setLoading(false);

    }
  }

  // useEffect
  useEffect(() => {
    getWeather();
  }, []);

  return (
    <div className="app">

      {/* Navbar */}
      <Navbar />

      {/* Search Box */}
      <SearchBox
        city={city}
        setCity={setCity}
        getWeather={getWeather}
      />

      {/* Loading */}
      {
        loading ? (
          <h1 className="loading">
            Loading...
          </h1>
        ) : (
          weatherData && (
            <WeatherCard
              weatherData={weatherData}
            />
          )
        )
      }

      {/* Error */}
      {
        error && (
          <h2 className="error">
            {error}
          </h2>
        )
      }

      {/* Search History */}
      {
        history.length > 0 && (
          <SearchHistory
            history={history}
          />
        )
      }

    </div>
  );
}

export default App;