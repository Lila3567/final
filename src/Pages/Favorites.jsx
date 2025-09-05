import { useSelector } from 'react-redux';
import FavoriteItem from '../Components/FavoriteItem';

function Favorites() {
  const favorites = useSelector((state) => state.favorites.favorites);

  return (
    <div>
      <h1>Favorites</h1>
      {favorites.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        favorites.map((city) => <FavoriteItem key={city} city={city} />)
      )}
    </div>
  );
}

export default Favorites;