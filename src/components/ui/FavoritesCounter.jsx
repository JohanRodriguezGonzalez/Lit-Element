import React from 'react';
import Icon from '../AppIcon';

const FavoritesCounter = ({ 
  count = 0, 
  onClick, 
  isActive = false 
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        relative flex items-center space-x-2 px-4 py-2 rounded-lg
        transition-cosmic hover:scale-98 active:scale-95
        ${isActive 
          ? 'bg-primary text-primary-foreground cosmic-shadow-md' 
          : 'bg-card hover:bg-muted text-card-foreground hover:text-foreground'
        }
        min-h-[44px] min-w-[44px] md:min-w-auto
        cosmic-shadow-sm hover:cosmic-shadow-md
      `}
      aria-label={`View your ${count} favorite characters`}
      title="View your favorite characters"
    >
      <Icon 
        name="Heart" 
        size={20} 
        className={`${isActive ? 'fill-current' : ''}`}
      />
      
      {}
      {count > 0 && (
        <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-mono font-medium bg-accent text-accent-foreground rounded-full">
          {count > 99 ? '99+' : count}
        </span>
      )}
      
      {}
      <span className="hidden sm:inline-block text-sm font-medium">
        Favorites
      </span>
    </button>
  );
};

export default FavoritesCounter;