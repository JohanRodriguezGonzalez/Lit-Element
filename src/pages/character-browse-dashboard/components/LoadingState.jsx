import React from 'react';
import Icon from '../../../components/AppIcon';

const LoadingState = ({ message = "Cargando personajes..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-4">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon name="Zap" size={24} className="text-primary animate-pulse" />
        </div>
      </div>
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-foreground">
          {message}
        </h3>
        <p className="text-muted-foreground max-w-md">
          Explorando el multiverso de Rick y Morty para traerte los mejores personajes...
        </p>
      </div>
      {}
      <div className="flex space-x-1">
        {[0, 1, 2]?.map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-primary rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    </div>
  );
};

export default LoadingState;