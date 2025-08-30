import React from 'react'; 
import FavoritesCounter from './FavoritesCounter';

const NavigationHeader = ({ 
  favoritesCount = 0, 
  onFavoritesClick, 
  brandConfig = { 
    title: 'Rick and Morty Favorites',
    showLogo: true 
  } 
}) => {
  return (
    <header className="sticky top-0 z-100 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="w-full px-5 md:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Brand Identity Area */}
          <div className="flex items-center space-x-3">
            {/* Imagen decorativa a la izquierda */}
            <img
              src="src/public/logotype.png"
              alt="Decorativa"
              className="w-23 h-16 object-contain"
            />

          
          </div>

          {/* Favorites Access Point */}
          <div className="flex items-center">
            <FavoritesCounter 
              count={favoritesCount}
              onClick={onFavoritesClick}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavigationHeader;