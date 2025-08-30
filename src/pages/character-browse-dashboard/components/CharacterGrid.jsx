import React from 'react';
import CharacterCard from './CharacterCard';

const CharacterGrid = ({ 
  characters = [], 
  favorites = [], 
  onToggleFavorite, 
  onCharacterClick,
  loading = false 
}) => {
  const isFavorite = (characterId) => {
    return favorites?.some(fav => fav?.id === characterId);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 })?.map((_, index) => (
          <div key={index} className="bg-card border border-border rounded-lg overflow-hidden animate-shimmer">
            <div className="aspect-square bg-muted" />
            <div className="p-4 space-y-3">
              <div className="h-6 bg-muted rounded animate-shimmer" />
              <div className="space-y-2">
                <div className="h-4 bg-muted rounded animate-shimmer" />
                <div className="h-4 bg-muted rounded animate-shimmer" />
                <div className="h-4 bg-muted rounded w-3/4 animate-shimmer" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (characters?.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
          <span className="text-4xl">🚀</span>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No se encontraron personajes
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          No hay personajes disponibles en este momento. Intenta recargar la página o verifica tu conexión.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {characters?.map((character) => (
        <CharacterCard
          key={character?.id}
          character={character}
          isFavorite={isFavorite(character?.id)}
          onToggleFavorite={onToggleFavorite}
          onCardClick={onCharacterClick}
        />
      ))}
    </div>
  );
};

export default CharacterGrid;