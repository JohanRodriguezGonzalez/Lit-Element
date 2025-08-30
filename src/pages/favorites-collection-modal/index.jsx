import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ModalOverlay from '../../components/ui/ModalOverlay';
import FavoritesModalHeader from './components/FavoritesModalHeader';
import FavoritesGrid from './components/FavoritesGrid';
import EmptyFavoritesState from './components/EmptyFavoritesState';
import FavoritesModalFooter from './components/FavoritesModalFooter';

const FavoritesCollectionModal = () => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(true);

  
  const mockFavorites = [
    {
      id: 1,
      name: "Rick Sanchez",
      status: "Alive",
      species: "Human",
      gender: "Male",
      origin: { name: "Earth (C-137)" },
      image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg"
    },
    {
      id: 2,
      name: "Morty Smith",
      status: "Alive",
      species: "Human", 
      gender: "Male",
      origin: { name: "unknown" },
      image: "https://rickandmortyapi.com/api/character/avatar/2.jpeg"
    },
    {
      id: 3,
      name: "Summer Smith",
      status: "Alive",
      species: "Human",
      gender: "Female", 
      origin: { name: "Earth (Replacement Dimension)" },
      image: "https://rickandmortyapi.com/api/character/avatar/3.jpeg"
    },
    {
      id: 4,
      name: "Beth Smith",
      status: "Alive",
      species: "Human",
      gender: "Female",
      origin: { name: "Earth (Replacement Dimension)" },
      image: "https://rickandmortyapi.com/api/character/avatar/4.jpeg"
    },
    {
      id: 5,
      name: "Jerry Smith", 
      status: "Alive",
      species: "Human",
      gender: "Male",
      origin: { name: "Earth (Replacement Dimension)" },
      image: "https://rickandmortyapi.com/api/character/avatar/5.jpeg"
    },
    {
      id: 6,
      name: "Abadango Cluster Princess",
      status: "Alive", 
      species: "Alien",
      gender: "Female",
      origin: { name: "Abadango" },
      image: "https://rickandmortyapi.com/api/character/avatar/6.jpeg"
    }
  ];

 
  useEffect(() => {
   
    const savedFavorites = localStorage.getItem('rickMortyFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    } else {
     
      setFavorites(mockFavorites);
      localStorage.setItem('rickMortyFavorites', JSON.stringify(mockFavorites));
    }
  }, []);

 
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      navigate('/character-browse-dashboard');
    }, 150);
  };


  const handleRemoveFromFavorites = (characterId) => {
    const updatedFavorites = favorites?.filter(char => char?.id !== characterId);
    setFavorites(updatedFavorites);
    

    localStorage.setItem('rickMortyFavorites', JSON.stringify(updatedFavorites));
    
    
    window.dispatchEvent(new CustomEvent('favoritesUpdated', { 
      detail: { count: updatedFavorites.length } 
    }));
  };


  const handleContinueBrowsing = () => {
    handleCloseModal();
  };

  return (
    <div className="min-h-screen bg-background">
      <ModalOverlay
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Colección de Favoritos"
        size="xl"
      >
        {}
        <FavoritesModalHeader
          favoritesCount={favorites?.length}
          onClose={handleCloseModal}
        />

        {}
        <div className="min-h-[400px]">
          {favorites?.length === 0 ? (
            <EmptyFavoritesState onContinueBrowsing={handleContinueBrowsing} />
          ) : (
            <div className="p-6">
              <FavoritesGrid
                favorites={favorites}
                onRemoveFromFavorites={handleRemoveFromFavorites}
              />
            </div>
          )}
        </div>

        {}
        <FavoritesModalFooter
          onContinueBrowsing={handleContinueBrowsing}
          hasItems={favorites?.length > 0}
        />
      </ModalOverlay>
    </div>
  );
};

export default FavoritesCollectionModal;