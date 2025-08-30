import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CharacterCard = ({ 
  character, 
  isFavorite = false, 
  onToggleFavorite, 
  onCardClick,
  showRemoveButton = false 
}) => {
  const handleFavoriteClick = (e) => {
    e?.stopPropagation();
    onToggleFavorite?.(character);
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'alive':
        return 'text-success';
      case 'dead':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div 
      className="group relative bg-card border border-border rounded-lg overflow-hidden cosmic-shadow-sm hover:cosmic-shadow-md transition-cosmic cursor-pointer"
      onClick={() => onCardClick?.(character)}
    >
      {/* Character Image */}
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={character?.image}
          alt={`${character?.name} - Personaje de Rick y Morty`}
          className="w-full h-full object-cover group-hover:scale-105 transition-cosmic-slow"
        />
        
        {/* Favorite Toggle Button */}
        <div className="absolute top-3 right-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleFavoriteClick}
            className={`
              w-10 h-10 rounded-full backdrop-blur-sm border
              ${isFavorite 
                ? 'bg-error/90 border-error text-error-foreground hover:bg-error' 
                : 'bg-background/80 border-border text-muted-foreground hover:bg-background hover:text-error'
              }
              transition-cosmic hover:scale-110 active:scale-95
            `}
            aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          >
            <Icon 
              name="Heart" 
              size={18} 
              className={isFavorite ? 'fill-current' : ''} 
            />
          </Button>
        </div>

        {/* Status Indicator */}
        <div className="absolute bottom-3 left-3">
          <div className="flex items-center space-x-1 px-2 py-1 bg-background/90 backdrop-blur-sm rounded-full border border-border">
            <div className={`w-2 h-2 rounded-full ${
              character?.status?.toLowerCase() === 'alive' ? 'bg-success' :
              character?.status?.toLowerCase() === 'dead' ? 'bg-error' : 'bg-muted-foreground'
            }`} />
            <span className={`text-xs font-medium ${getStatusColor(character?.status)}`}>
              {character?.status === 'Alive' ? 'Vivo' : 
               character?.status === 'Dead' ? 'Muerto' : 
               character?.status === 'unknown' ? 'Desconocido' : character?.status}
            </span>
          </div>
        </div>
      </div>
      {/* Character Info */}
      <div className="p-4">
        <h3 className="font-semibold text-card-foreground text-lg mb-2 line-clamp-1 group-hover:text-primary transition-cosmic">
          {character?.name}
        </h3>
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm">
            <Icon name="Dna" size={16} className="text-muted-foreground" />
            <span className="text-muted-foreground">Especie:</span>
            <span className="text-card-foreground font-medium">
              {character?.species === 'Human' ? 'Humano' : 
               character?.species === 'Alien' ? 'Alienígena' : character?.species}
            </span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm">
            <Icon 
              name={character?.gender === 'Male' ? 'User' : character?.gender === 'Female' ? 'UserCheck' : 'Users'} 
              size={16} 
              className="text-muted-foreground" 
            />
            <span className="text-muted-foreground">Género:</span>
            <span className="text-card-foreground font-medium">
              {character?.gender === 'Male' ? 'Masculino' : 
               character?.gender === 'Female' ? 'Femenino' : 
               character?.gender === 'Genderless' ? 'Sin género' : 
               character?.gender === 'unknown' ? 'Desconocido' : character?.gender}
            </span>
          </div>

          {character?.location && (
            <div className="flex items-center space-x-2 text-sm">
              <Icon name="MapPin" size={16} className="text-muted-foreground" />
              <span className="text-muted-foreground">Ubicación:</span>
              <span className="text-card-foreground font-medium line-clamp-1">
                {character?.location?.name}
              </span>
            </div>
          )}
        </div>

        {/* Remove Button for Favorites Modal */}
        {showRemoveButton && (
          <div className="mt-4 pt-3 border-t border-border">
            <Button
              variant="destructive"
              size="sm"
              onClick={handleFavoriteClick}
              iconName="Trash2"
              iconPosition="left"
              fullWidth
            >
              Quitar de favoritos
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CharacterCard;