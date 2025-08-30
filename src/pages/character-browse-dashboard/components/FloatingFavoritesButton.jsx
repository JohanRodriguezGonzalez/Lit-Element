import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FloatingFavoritesButton = ({ 
  favoritesCount = 0, 
  onClick,
  className = "" 
}) => {
  return (
    <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
      <Button
        variant="default"
        size="lg"
        onClick={onClick}
        className="rounded-full cosmic-shadow-lg hover:cosmic-shadow-xl transition-cosmic hover:scale-105 active:scale-95 min-w-[56px] min-h-[56px]"
        aria-label={`Ver ${favoritesCount} personajes favoritos`}
      >
        <div className="relative flex items-center space-x-2">
          <Icon name="Heart" size={24} className="fill-current" />
          
          {}
          {favoritesCount > 0 && (
            <div className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1.5 bg-error text-error-foreground text-xs font-mono font-bold rounded-full flex items-center justify-center cosmic-shadow-sm">
              {favoritesCount > 99 ? '99+' : favoritesCount}
            </div>
          )}
          
          {}
          <span className="hidden sm:inline-block font-medium">
            Favoritos
          </span>
        </div>
      </Button>
    </div>
  );
};

export default FloatingFavoritesButton;