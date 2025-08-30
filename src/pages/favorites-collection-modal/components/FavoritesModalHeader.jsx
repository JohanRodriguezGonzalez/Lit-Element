import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FavoritesModalHeader = ({ favoritesCount, onClose }) => {
  return (
    <div className="flex items-center justify-between p-6 border-b border-border bg-card/50 backdrop-blur-sm">
      {}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
          <Icon name="Heart" size={20} className="text-primary-foreground fill-current" />
        </div>
        
        <div>
          <h2 className="text-xl font-semibold text-card-foreground">
            Mis Favoritos
          </h2>
          <p className="text-sm text-muted-foreground">
            {favoritesCount} {favoritesCount === 1 ? 'personaje guardado' : 'personajes guardados'}
          </p>
        </div>
      </div>

      {}
      <Button
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="hover:bg-muted"
        aria-label="Cerrar modal de favoritos"
      >
        <Icon name="X" size={20} />
      </Button>
    </div>
  );
};

export default FavoritesModalHeader;