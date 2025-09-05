import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { removeFavorite } from '../redux/favoriteSlice';
import { Link } from 'react-router-dom';

function FavoriteItem({ city }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchWeather = async () => {
      try {
     const API_KEY = "c8b5be66993786e741ad457b0f4d41a4";
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );
        if (!response.ok) throw new Error('City not found');
        const data = await response.json();
        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [city]);

  if (loading) return <div className="spinner"></div>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="favorite-item fade-in">
      <h3>{city}</h3>
      <img
        src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt="weather icon"
      />
      <p>Temperature: {Math.round(weather.main.temp)}°C</p>
      <p>Description: {weather.weather[0].description}</p>
      <button onClick={() => dispatch(removeFavorite(city))}>Remove</button>
      <Link to={`/details/${encodeURIComponent(city)}`}>View Details</Link>
    </div>
  );
}

export default FavoriteItem;