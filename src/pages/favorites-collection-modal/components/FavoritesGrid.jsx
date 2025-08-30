import React from 'react';
import FavoriteCharacterCard from './FavoriteCharacterCard';

const FavoritesGrid = ({ favorites, onRemoveFromFavorites }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {favorites?.map((character) => (
        <FavoriteCharacterCard
          key={character?.id}
          character={character}
          onRemoveFromFavorites={onRemoveFromFavorites}
        />
      ))}
    </div>
  );
};

export default FavoritesGrid;