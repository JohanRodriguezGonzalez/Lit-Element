import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import FavoritesCollectionModal from './pages/favorites-collection-modal';
import CharacterBrowseDashboard from './pages/character-browse-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<CharacterBrowseDashboard />} />
        <Route path="/favorites-collection-modal" element={<FavoritesCollectionModal />} />
        <Route path="/character-browse-dashboard" element={<CharacterBrowseDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
