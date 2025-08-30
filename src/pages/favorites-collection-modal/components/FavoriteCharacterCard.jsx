import React from 'react';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FavoriteCharacterCard = ({ character, onRemoveFromFavorites }) => {
  const handleRemove = () => {
    onRemoveFromFavorites(character?.id);
  };

  const getSpeciesIcon = (species) => {
    switch (species?.toLowerCase()) {
      case 'human':
        return 'User';
      case 'alien':
        return 'Zap';
      case 'robot':
        return 'Bot';
      case 'humanoid':
        return 'Users';
      default:
        return 'HelpCircle';
    }
  };

  const getGenderIcon = (gender) => {
    switch (gender?.toLowerCase()) {
      case 'male':
        return 'User';
      case 'female':
        return 'UserCheck';
      case 'genderless':
        return 'UserX';
      default:
        return 'User';
    }
  };

  return (
    <div className="group bg-card border border-border rounded-lg overflow-hidden cosmic-shadow-sm hover:cosmic-shadow-md transition-cosmic-slow hover:scale-[1.02]">
      {}
      <div className="relative overflow-hidden h-48 bg-muted">
        <Image
          src={character?.image}
          alt={`${character?.name} - Personaje de Rick y Morty`}
          className="w-full h-full object-cover group-hover:scale-105 transition-cosmic-slow"
        />
        
        {}
        <div className="absolute top-3 left-3">
          <div className={`
            flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium
            ${character?.status === 'Alive' ?'bg-success/20 text-success border border-success/30' 
              : character?.status === 'Dead' ?'bg-error/20 text-error border border-error/30' :'bg-warning/20 text-warning border border-warning/30'
            }
          `}>
            <div className={`
              w-2 h-2 rounded-full
              ${character?.status === 'Alive' ?'bg-success' 
                : character?.status === 'Dead' ?'bg-error' :'bg-warning'
              }
            `}></div>
            <span>{character?.status}</span>
          </div>
        </div>

        {}
        <div className="absolute top-3 right-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 flex items-center justify-center">
            <Icon name="Heart" size={16} className="text-primary fill-current" />
          </div>
        </div>
      </div>
      {}
      <div className="p-4">
        <h3 className="font-semibold text-card-foreground text-lg mb-3 line-clamp-1">
          {character?.name}
        </h3>

        {}
        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name={getSpeciesIcon(character?.species)} size={16} />
            <span>Especie: {character?.species}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name={getGenderIcon(character?.gender)} size={16} />
            <span>Género: {character?.gender}</span>
          </div>

          {character?.origin?.name && (
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="MapPin" size={16} />
              <span className="line-clamp-1">Origen: {character?.origin?.name}</span>
            </div>
          )}
        </div>

        {}
        <Button
          variant="destructive"
          size="sm"
          fullWidth
          onClick={handleRemove}
          iconName="Trash2"
          iconPosition="left"
          className="group-hover:animate-bounce-gentle"
        >
          Eliminar de Favoritos
        </Button>
      </div>
    </div>
  );
};

export default FavoriteCharacterCard;