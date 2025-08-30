import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyFavoritesState = ({ onContinueBrowsing }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      {}
      <div className="relative mb-8">
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4">
          <Icon name="Heart" size={48} className="text-muted-foreground" />
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-muted flex items-center justify-center">
          <Icon name="Plus" size={16} className="text-muted-foreground" />
        </div>
      </div>

      {}
      <h3 className="text-xl font-semibold text-foreground mb-3">
        Tu colección está vacía
      </h3>
      
      <p className="text-muted-foreground max-w-sm mb-8 leading-relaxed">
        Explora los personajes de Rick y Morty y añade tus favoritos para crear tu colección personalizada.
      </p>

      {}
      <Button
        variant="default"
        size="lg"
        onClick={onContinueBrowsing}
        iconName="Search"
        iconPosition="left"
        className="min-w-[200px]"
      >
        Explorar Personajes
      </Button>

      {}
      <div className="flex items-center space-x-2 mt-8 opacity-50">
        <div className="w-2 h-2 rounded-full bg-primary"></div>
        <div className="w-2 h-2 rounded-full bg-secondary"></div>
        <div className="w-2 h-2 rounded-full bg-accent"></div>
      </div>
    </div>
  );
};

export default EmptyFavoritesState;