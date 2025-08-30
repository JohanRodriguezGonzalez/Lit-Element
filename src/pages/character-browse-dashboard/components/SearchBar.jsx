import React, { useState, useEffect } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SearchBar = ({ onSearch, loading = false }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');


  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

 
  useEffect(() => {
    onSearch?.(debouncedTerm);
  }, [debouncedTerm, onSearch]);

  const handleClear = () => {
    setSearchTerm('');
    setDebouncedTerm('');
  };

  return (
    <div className="relative max-w-md mx-auto">
      <div className="relative">
        <Input
          type="search"
          placeholder="Buscar personajes por nombre..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e?.target?.value)}
          className="pl-10 pr-10"
          disabled={loading}
        />
        
        {}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          <Icon name="Search" size={18} />
        </div>

        {}
        {searchTerm && (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClear}
            className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 text-muted-foreground hover:text-foreground"
            aria-label="Limpiar búsqueda"
          >
            <Icon name="X" size={16} />
          </Button>
        )}

        {}
        {loading && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>
      {}
      {searchTerm && !loading && (
        <div className="absolute top-full left-0 right-0 mt-1 text-xs text-muted-foreground text-center">
          Buscando "{searchTerm}"...
        </div>
      )}
    </div>
  );
};

export default SearchBar;