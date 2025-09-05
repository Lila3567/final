import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';

function Home() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (city) => {
    setLoading(true);
    setError('');
    setWeather(null);
    try {
     const API_KEY = "c8b5be66993786e741ad457b0f4d41a4";
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) throw new Error('City not found or API error');
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Home</h1>
      <SearchBar onSearch={handleSearch} />
      {loading && <div className="spinner"></div>}
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard weather={weather} showDetails={true} hasForecast={false} />}
    </div>
  );
}

export default Home;