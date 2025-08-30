import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FilterControls = ({ 
  filters = {}, 
  onFilterChange, 
  onClearFilters,
  loading = false 
}) => {
  const statusOptions = [
    { value: '', label: 'Todos los estados' },
    { value: 'alive', label: 'Vivo' },
    { value: 'dead', label: 'Muerto' },
    { value: 'unknown', label: 'Desconocido' }
  ];

  const speciesOptions = [
    { value: '', label: 'Todas las especies' },
    { value: 'human', label: 'Humano' },
    { value: 'alien', label: 'Alienígena' },
    { value: 'humanoid', label: 'Humanoide' },
    { value: 'poopybutthole', label: 'Poopybutthole' },
    { value: 'mythological', label: 'Mitológico' },
    { value: 'unknown', label: 'Desconocido' },
    { value: 'animal', label: 'Animal' },
    { value: 'disease', label: 'Enfermedad' },
    { value: 'robot', label: 'Robot' },
    { value: 'cronenberg', label: 'Cronenberg' },
    { value: 'planet', label: 'Planeta' }
  ];

  const genderOptions = [
    { value: '', label: 'Todos los géneros' },
    { value: 'male', label: 'Masculino' },
    { value: 'female', label: 'Femenino' },
    { value: 'genderless', label: 'Sin género' },
    { value: 'unknown', label: 'Desconocido' }
  ];

  const hasActiveFilters = Object.values(filters)?.some(value => value && value !== '');

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-card-foreground flex items-center space-x-2">
          <Icon name="Filter" size={16} />
          <span>Filtros</span>
        </h3>
        
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
            disabled={loading}
          >
            Limpiar
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Select
          label="Estado"
          options={statusOptions}
          value={filters?.status || ''}
          onChange={(value) => onFilterChange?.('status', value)}
          disabled={loading}
          className="w-full"
        />

        <Select
          label="Especie"
          options={speciesOptions}
          value={filters?.species || ''}
          onChange={(value) => onFilterChange?.('species', value)}
          disabled={loading}
          searchable
          className="w-full"
        />

        <Select
          label="Género"
          options={genderOptions}
          value={filters?.gender || ''}
          onChange={(value) => onFilterChange?.('gender', value)}
          disabled={loading}
          className="w-full"
        />
      </div>
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
          <span className="text-xs text-muted-foreground">Filtros activos:</span>
          {filters?.status && (
            <span className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
              Estado: {statusOptions?.find(opt => opt?.value === filters?.status)?.label}
            </span>
          )}
          {filters?.species && (
            <span className="inline-flex items-center px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full">
              Especie: {speciesOptions?.find(opt => opt?.value === filters?.species)?.label}
            </span>
          )}
          {filters?.gender && (
            <span className="inline-flex items-center px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">
              Género: {genderOptions?.find(opt => opt?.value === filters?.gender)?.label}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterControls;