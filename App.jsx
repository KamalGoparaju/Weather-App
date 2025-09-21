import { useState, useEffect } from "react";

const API_KEY = import.meta.env.VITE_API_KEY;

function App() {
  const [cities, setCities] = useState([
    "Hyderabad",
    "Delhi",
    "Mumbai",
    "London",
    "New York",
  ]);
  const [weatherData, setWeatherData] = useState([]);
  const [newCity, setNewCity] = useState("");

  const fetchWeather = async () => {
    try {
      const promises = cities.map(async (city) => {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=en`
        );
        const data = await response.json();
        return { ...data, lastUpdated: new Date() };
      });
      const results = await Promise.all(promises);
      setWeatherData(results);
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  const addCity = () => {
    if (newCity && !cities.includes(newCity)) {
      setCities([...cities, newCity]);
      setNewCity("");
    }
  };

  const removeCity = (cityToRemove) => {
    setCities(cities.filter((city) => city !== cityToRemove));
  };

  useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, 300000); // 5 min
    return () => clearInterval(interval);
  }, [cities]);

  const getWeatherBackground = (main) => {
    switch (main) {
      case "Clear":
        return "bg-gradient-to-br from-yellow-300 to-orange-500";
      case "Clouds":
        return "bg-gradient-to-br from-gray-300 to-gray-500";
      case "Rain":
        return "bg-gradient-to-br from-blue-400 to-blue-700";
      case "Snow":
        return "bg-gradient-to-br from-blue-100 to-blue-300";
      case "Thunderstorm":
        return "bg-gradient-to-br from-purple-600 to-indigo-900";
      default:
        return "bg-gradient-to-br from-green-300 to-blue-400";
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 p-6 text-white">
      <h1 className="text-4xl font-extrabold mb-8 drop-shadow-lg">
        🌦️ Weather Dashboard
      </h1>

      {/* Search bar */}
      <div className="flex gap-2 mb-8">
        <input
          type="text"
          placeholder="Enter city name"
          value={newCity}
          onChange={(e) => setNewCity(e.target.value)}
          className="p-3 rounded-xl text-gray-900 w-64 shadow-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <button
          onClick={addCity}
          className="px-6 py-3 bg-yellow-400 text-black font-bold rounded-xl shadow-lg hover:bg-yellow-300 transition transform hover:scale-105"
        >
          ➕ Add City
        </button>
      </div>

      {/* Weather cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {weatherData.map(
          (weather, index) =>
            weather.cod === 200 && (
              <div
                key={index}
                className={`relative p-6 rounded-2xl shadow-xl text-center hover:scale-105 hover:shadow-2xl transition transform duration-300 ${getWeatherBackground(
                  weather.weather[0].main
                )}`}
              >
                {/* ❌ Remove Button */}
                <button
                  onClick={() => removeCity(weather.name)}
                  className="absolute top-3 right-3 text-white hover:text-red-400 text-lg font-bold"
                >
                  ❌
                </button>

                {/* 🌦️ Weather Icon */}
                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description}
                  className="mx-auto mb-2"
                />

                <h2 className="text-2xl font-bold drop-shadow-md">
                  {weather.name}
                </h2>
                <p className="capitalize text-lg opacity-90">
                  {weather.weather[0].description}
                </p>
                <p className="text-4xl font-extrabold my-2">
                  {weather.main.temp}°C
                </p>
                <div className="flex justify-between text-sm mt-4 px-4 opacity-90">
                  <p>💧 {weather.main.humidity}%</p>
                  <p>🌬️ {weather.wind.speed} m/s</p>
                </div>

                {/* ⏱️ Last Updated per city */}
                <p className="text-xs mt-4 opacity-75">
                  Last updated: {weather.lastUpdated.toLocaleTimeString()}
                </p>
              </div>
            )
        )}
      </div>
    </div>
  );
}

export default App;
