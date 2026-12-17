import { useFavorites } from '../../context/FavoritesContext';
import { FaHeart, FaRegHeart} from 'react-icons/fa'
function FavoriteButton({ eventId }) {

const { favorites, toggleFavorite } = useFavorites();

const isFavorite = favorites.includes(eventId);

const handleClick = () => {
    toggleFavorite(eventId)
}
  return (
    <button
    type='button'
    className={` flex h-[36px] w-[36px] items-center justify-center rounded-lg  border border-border text-xl ${isFavorite ? 'text-primary': 'text-muted'}`}
    onClick={handleClick}
    >
{isFavorite ? <FaHeart className='text-primary'></FaHeart>: <FaRegHeart></FaRegHeart>}
    </button>
  )
}

export default FavoriteButton
