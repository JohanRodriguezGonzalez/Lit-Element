import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import ModalOverlay from '../../components/ui/ModalOverlay';
import CharacterCard from './components/CharacterCard';
import CharacterGrid from './components/CharacterGrid';
import SearchBar from './components/SearchBar';
import FilterControls from './components/FilterControls';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import FloatingFavoritesButton from './components/FloatingFavoritesButton';
import PaginationControls from './components/PaginationControls';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const CharacterBrowseDashboard = () => {
  const navigate = useNavigate();
  
  
  const [characters, setCharacters] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    species: '',
    gender: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showFavoritesModal, setShowFavoritesModal] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  
  const mockCharacters = [
    {
      id: 1,
      name: "Rick Sanchez",
      status: "Alive",
      species: "Human",
      gender: "Male",
      image: "src/public/Rick_Sanchez.png",
      location: { name: "Citadel of Ricks" },
      origin: { name: "Earth (C-137)" }
    },
    {
      id: 2,
      name: "Morty Smith",
      status: "Alive",
      species: "Human",
      gender: "Male",
      image: "src/public/morty.png",
      location: { name: "Citadel of Ricks" },
      origin: { name: "Earth (Replacement Dimension)" }
    },
    {
      id: 3,
      name: "Summer Smith",
      status: "Alive",
      species: "Human",
      gender: "Female",
      image: "src/public/summer.png",
      location: { name: "Earth (Replacement Dimension)" },
      origin: { name: "Earth (Replacement Dimension)" }
    },
    {
      id: 4,
      name: "Beth Smith",
      status: "Alive",
      species: "Human",
      gender: "Female",
      image: "src/public/beth.png",
      location: { name: "Earth (Replacement Dimension)" },
      origin: { name: "Earth (Replacement Dimension)" }
    },
    {
      id: 5,
      name: "Jerry Smith",
      status: "Alive",
      species: "Human",
      gender: "Male",
      image: "src/public/jerry.png",
      location: { name: "Earth (Replacement Dimension)" },
      origin: { name: "Earth (Replacement Dimension)" }
    },
    {
      id: 6,
      name: "Abadango Cluster Princess",
      status: "Alive",
      species: "Alien",
      gender: "Female",
      image: "src/public/abadango.png",
      location: { name: "Abadango" },
      origin: { name: "Abadango" }
    },
    {
      id: 7,
      name: "Abradolf Lincler",
      status: "unknown",
      species: "Human",
      gender: "Male",
      image: "src/public/ablador.png",
      location: { name: "Testicle Monster Dimension" },
      origin: { name: "Earth (Replacement Dimension)" }
    },
    {
      id: 8,
      name: "Adjudicator Rick",
      status: "Dead",
      species: "Human",
      gender: "Male",
      image:"src/public/adjudicator.png",
      location: { name: "Citadel of Ricks" },
      origin: { name: "unknown" }
    },
    {
      id: 9,
      name: "Agency Director",
      status: "Dead",
      species: "Human",
      gender: "Male",
      image: "src/public/agency.png",
      location: { name: "Earth (Replacement Dimension)" },
      origin: { name: "Earth (Replacement Dimension)" }
    },
    {
      id: 10,
      name: "Alan Rails",
      status: "Dead",
      species: "Human",
      gender: "Male",
      image: "src/public/alan.png",
      location: { name: "Worldender\'s lair" },
      origin: { name: "unknown" }
    },
    {
      id: 11,
      name: "Albert Einstein",
      status: "Dead",
      species: "Human",
      gender: "Male",
      image: "src/public/albert.png",
      location: { name: "Earth (Replacement Dimension)" },
      origin: { name: "Earth (Replacement Dimension)" }
    },
    {
      id: 12,
      name: "Alexander",
      status: "Dead",
      species: "Human",
      gender: "Male",
      image: "src/public/alexander.png",
      location: { name: "Anatomy Park" },
      origin: { name: "Earth (C-137)" }
    }
  ];

  
  useEffect(() => {
    const savedFavorites = localStorage.getItem('rickMortyFavorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (error) {
        console.error('Error loading favorites:', error);
      }
    }
  }, []);

  
  useEffect(() => {
    localStorage.setItem('rickMortyFavorites', JSON.stringify(favorites));
  }, [favorites]);


  const fetchCharacters = useCallback(async (page = 1, search = '', filterParams = {}) => {
    setLoading(true);
    setError(null);

    try {
   
      await new Promise(resolve => setTimeout(resolve, 1000));

      let filteredCharacters = [...mockCharacters];

   
      if (search?.trim()) {
        filteredCharacters = filteredCharacters?.filter(char =>
          char?.name?.toLowerCase()?.includes(search?.toLowerCase())
        );
      }

     
      if (filterParams?.status) {
        filteredCharacters = filteredCharacters?.filter(char =>
          char?.status?.toLowerCase() === filterParams?.status?.toLowerCase()
        );
      }

     
      if (filterParams?.species) {
        filteredCharacters = filteredCharacters?.filter(char =>
          char?.species?.toLowerCase() === filterParams?.species?.toLowerCase()
        );
      }

     
      if (filterParams?.gender) {
        filteredCharacters = filteredCharacters?.filter(char =>
          char?.gender?.toLowerCase() === filterParams?.gender?.toLowerCase()
        );
      }

      const itemsPerPage = 8;
      const startIndex = (page - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const paginatedCharacters = filteredCharacters?.slice(startIndex, endIndex);

      setCharacters(paginatedCharacters);
      setTotalPages(Math.ceil(filteredCharacters?.length / itemsPerPage));
      setCurrentPage(page);

    } catch (err) {
      setError('Error al cargar los personajes. Por favor, intenta de nuevo.');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);


  useEffect(() => {
    fetchCharacters(1, searchTerm, filters);
  }, [fetchCharacters, searchTerm, filters]);

 
  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  }, []);


  const handleFilterChange = useCallback((filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
    setCurrentPage(1);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters({
      status: '',
      species: '',
      gender: ''
    });
    setSearchTerm('');
    setCurrentPage(1);
  }, []);


  const handlePageChange = useCallback((page) => {
    fetchCharacters(page, searchTerm, filters);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [fetchCharacters, searchTerm, filters]);


  const handleToggleFavorite = useCallback((character) => {
    setFavorites(prev => {
      const isAlreadyFavorite = prev?.some(fav => fav?.id === character?.id);
      
      if (isAlreadyFavorite) {
        return prev?.filter(fav => fav?.id !== character?.id);
      } else {
        return [...prev, character];
      }
    });
  }, []);

  const handleCharacterClick = useCallback((character) => {
    setSelectedCharacter(character);
  }, []);

  const handleFavoritesClick = useCallback(() => {
    setShowFavoritesModal(true);
  }, []);

 
  const handleRetry = useCallback(() => {
    fetchCharacters(currentPage, searchTerm, filters);
  }, [fetchCharacters, currentPage, searchTerm, filters]);

  return (
    <div className="min-h-screen bg-background relative">
     

      {}
      <NavigationHeader
        favoritesCount={favorites?.length}
        onFavoritesClick={handleFavoritesClick}
        brandConfig={{
          title: '',
          showLogo: true
        }}
      />
      {}
      <main className="container mx-auto px-4 py-8 space-y-8">
        {}
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Explora el Multiverso
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Descubre todos los personajes de Rick y Morty y guarda tus favoritos.
          </p>
        </div>

        {}
        <div className="space-y-6">
          <SearchBar 
            onSearch={handleSearch}
            loading={loading}
          />
          
          <FilterControls
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            loading={loading}
          />
        </div>

        {}
        {!loading && !error && (
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              {characters?.length > 0 
                ? `Mostrando ${characters?.length} personajes` 
                : 'No se encontraron personajes'
              }
            </span>
            {favorites?.length > 0 && (
              <span>
                {favorites?.length} favorito{favorites?.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>
        )}

        {}
        {loading ? (
          <LoadingState message="Cargando personajes del multiverso..." />
        ) : error ? (
          <ErrorState 
            error={error}
            onRetry={handleRetry}
          />
        ) : (
          <>
            <CharacterGrid
              characters={characters}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onCharacterClick={handleCharacterClick}
              loading={loading}
            />

            {}
            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              loading={loading}
              hasNextPage={currentPage < totalPages}
              hasPrevPage={currentPage > 1}
            />
          </>
        )}
      </main>
      {}
      <FloatingFavoritesButton
        favoritesCount={favorites?.length}
        onClick={handleFavoritesClick}
        className="md:hidden"
      />
      {}
      <ModalOverlay
        isOpen={showFavoritesModal}
        onClose={() => setShowFavoritesModal(false)}
        title={`Mis Favoritos (${favorites?.length})`}
        size="xl"
      >
        <div className="p-6">
          {favorites?.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-muted flex items-center justify-center">
                <Icon name="Heart" size={32} className="text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                No tienes favoritos aún
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Explora los personajes y haz clic en el corazón para agregarlos a tu colección de favoritos.
              </p>
              <Button
                variant="default"
                onClick={() => setShowFavoritesModal(false)}
                iconName="Search"
                iconPosition="left"
              >
                Explorar personajes
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites?.map((character) => (
                <CharacterCard
                  key={character?.id}
                  character={character}
                  isFavorite={true}
                  onToggleFavorite={handleToggleFavorite}
                  onCardClick={handleCharacterClick}
                  showRemoveButton={true}
                />
              ))}
            </div>
          )}
        </div>
      </ModalOverlay>
      {}
      <ModalOverlay
        isOpen={!!selectedCharacter}
        onClose={() => setSelectedCharacter(null)}
        title={selectedCharacter?.name || 'Detalles del personaje'}
        size="lg"
      >
        {selectedCharacter && (
          <div className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="w-48 h-48 mx-auto md:mx-0 rounded-lg overflow-hidden">
                  <img
                    src={selectedCharacter?.image}
                    alt={selectedCharacter?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {selectedCharacter?.name}
                  </h3>
                  <div className="flex items-center space-x-2 mb-4">
                    <div className={`w-3 h-3 rounded-full ${
                      selectedCharacter?.status?.toLowerCase() === 'alive' ? 'bg-success' :
                      selectedCharacter?.status?.toLowerCase() === 'dead' ? 'bg-error' : 'bg-muted-foreground'
                    }`} />
                    <span className="text-foreground font-medium">
                      {selectedCharacter?.status === 'Alive' ? 'Vivo' : 
                       selectedCharacter?.status === 'Dead' ? 'Muerto' : 
                       selectedCharacter?.status === 'unknown' ? 'Desconocido' : selectedCharacter?.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Especie:</span>
                    <p className="font-medium text-foreground">
                      {selectedCharacter?.species === 'Human' ? 'Humano' : 
                       selectedCharacter?.species === 'Alien' ? 'Alienígena' : selectedCharacter?.species}
                    </p>
                  </div>
                  
                  <div>
                    <span className="text-muted-foreground">Género:</span>
                    <p className="font-medium text-foreground">
                      {selectedCharacter?.gender === 'Male' ? 'Masculino' : 
                       selectedCharacter?.gender === 'Female' ? 'Femenino' : 
                       selectedCharacter?.gender === 'Genderless' ? 'Sin género' : 
                       selectedCharacter?.gender === 'unknown' ? 'Desconocido' : selectedCharacter?.gender}
                    </p>
                  </div>
                  
                  <div>
                    <span className="text-muted-foreground">Ubicación:</span>
                    <p className="font-medium text-foreground">
                      {selectedCharacter?.location?.name || 'Desconocida'}
                    </p>
                  </div>
                  
                  <div>
                    <span className="text-muted-foreground">Origen:</span>
                    <p className="font-medium text-foreground">
                      {selectedCharacter?.origin?.name || 'Desconocido'}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <Button
                    variant={favorites?.some(fav => fav?.id === selectedCharacter?.id) ? "destructive" : "default"}
                    onClick={() => handleToggleFavorite(selectedCharacter)}
                    iconName="Heart"
                    iconPosition="left"
                    fullWidth
                  >
                    {favorites?.some(fav => fav?.id === selectedCharacter?.id) 
                      ? 'Quitar de favoritos' :'Agregar a favoritos'
                    }
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </ModalOverlay>
    </div>
  );
};

export default CharacterBrowseDashboard;