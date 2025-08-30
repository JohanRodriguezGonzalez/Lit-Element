import React from 'react';
import Button from '../../../components/ui/Button';

const FavoritesModalFooter = ({ onContinueBrowsing, hasItems }) => {
  if (!hasItems) return null;

  return (
    <div className="p-6 border-t border-border bg-card/30 backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0 sm:space-x-4">
        {/* Info Text */}
        <p className="text-sm text-muted-foreground text-center sm:text-left">
          Continúa explorando para descubrir más personajes increíbles
        </p>

        {/* Continue Browsing Button */}
        <Button
          variant="outline"
          onClick={onContinueBrowsing}
          iconName="Search"
          iconPosition="left"
          className="min-w-[180px]"
        >
          Seguir Explorando
        </Button>
      </div>
    </div>
  );
};

export default FavoritesModalFooter;