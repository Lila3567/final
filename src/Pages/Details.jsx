import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import WeatherCard from '../components/WeatherCard';

function Details() {
  const { city } = useParams();
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const API_KEY = "c8b5be66993786e741ad457b0f4d41a4";
        // Fetch current weather
        const weatherRes = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );
        if (!weatherRes.ok) throw new Error('City not found');
        const weatherData = await weatherRes.json();
        setWeather(weatherData);

        // Fetch forecast
        const forecastRes = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );
        if (!forecastRes.ok) throw new Error('Forecast not available');
        const forecastData = await forecastRes.json();

        // Process to get daily forecast (closest to noon)
        const getDailyForecast = (list) => {
          const daily = {};
          list.forEach((item) => {
            const dateKey = new Date(item.dt * 1000).toDateString();
            if (!daily[dateKey] || 
                Math.abs(new Date(item.dt * 1000).getHours() - 12) < 
                Math.abs(new Date(daily[dateKey].dt * 1000).getHours() - 12)) {
              daily[dateKey] = item;
            }
          });
          return Object.values(daily);
        };

        setForecast(getDailyForecast(forecastData.list));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [city]);

  if (loading) return <div className="spinner"></div>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="fade-in">
      <h1>Details for {city}</h1>
      {weather && <WeatherCard weather={weather} showDetails={true} hasForecast={true} />}
      <h2>5-Day Forecast</h2>
      <div className="forecast-list">
        {forecast.map((item, index) => (
          <div key={index} className="forecast-item fade-in">
            <p>Date: {new Date(item.dt * 1000).toLocaleDateString()}</p>
            <img
              src={`http://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
              alt="forecast icon"
            />
            <p>Temperature: {Math.round(item.main.temp)}°C</p>
            <p>Description: {item.weather[0].description}</p>
          </div>
        ))}
      </div>
      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default Details;