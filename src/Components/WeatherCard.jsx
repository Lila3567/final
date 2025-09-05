import { useSelector, useDispatch } from 'react-redux';
import { addFavorite, removeFavorite } from '../redux/favoriteSlice';
import { Link } from 'react-router-dom';

function WeatherCard({ weather, showDetails = false, hasForecast = false }) {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.favorites);
  const isFavorite = favorites.includes(weather.name);

  const handleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(weather.name));
    } else {
      dispatch(addFavorite(weather.name));
    }
  };

  return (
    <div className="weather-card fade-in">
      <h2>{weather.name}, {weather.sys.country}</h2>
      <img
        src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt="weather icon"
      />
      <p>Temperature: {Math.round(weather.main.temp)}°C</p>
      <p>Description: {weather.weather[0].description}</p>
      {showDetails && (
        <>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind Speed: {weather.wind.speed} m/s</p>
        </>
      )}
      <button onClick={handleFavorite}>
        {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
      </button>
      {!hasForecast && (
        <Link to={`/details/${encodeURIComponent(weather.name)}`}>View Forecast</Link>
      )}
    </div>
  );
}

export default WeatherCard;