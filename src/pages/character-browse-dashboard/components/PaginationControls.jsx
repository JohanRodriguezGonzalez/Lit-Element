import React from 'react';
import Button from '../../../components/ui/Button';


const PaginationControls = ({ 
  currentPage = 1, 
  totalPages = 1, 
  onPageChange,
  loading = false,
  hasNextPage = false,
  hasPrevPage = false 
}) => {
  const handlePrevious = () => {
    if (hasPrevPage && !loading) {
      onPageChange?.(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (hasNextPage && !loading) {
      onPageChange?.(currentPage + 1);
    }
  };

  const getVisiblePages = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages?.push(i);
      }
    } else {
      const start = Math.max(1, currentPage - 2);
      const end = Math.min(totalPages, start + maxVisible - 1);
      
      for (let i = start; i <= end; i++) {
        pages?.push(i);
      }
      
      if (start > 1) {
        pages?.unshift('...');
        pages?.unshift(1);
      }
      
      if (end < totalPages) {
        pages?.push('...');
        pages?.push(totalPages);
      }
    }
    
    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center space-x-2 py-8">
      {}
      <Button
        variant="outline"
        size="sm"
        onClick={handlePrevious}
        disabled={!hasPrevPage || loading}
        iconName="ChevronLeft"
        iconPosition="left"
        className="min-w-[44px]"
        aria-label="Página anterior"
      >
        <span className="hidden sm:inline">Anterior</span>
      </Button>
      {}
      <div className="flex items-center space-x-1">
        {getVisiblePages()?.map((page, index) => (
          <React.Fragment key={index}>
            {page === '...' ? (
              <span className="px-3 py-2 text-muted-foreground">...</span>
            ) : (
              <Button
                variant={currentPage === page ? "default" : "ghost"}
                size="sm"
                onClick={() => onPageChange?.(page)}
                disabled={loading}
                className="min-w-[44px] min-h-[44px]"
                aria-label={`Ir a página ${page}`}
                aria-current={currentPage === page ? 'page' : undefined}
              >
                {page}
              </Button>
            )}
          </React.Fragment>
        ))}
      </div>
      {}
      <Button
        variant="outline"
        size="sm"
        onClick={handleNext}
        disabled={!hasNextPage || loading}
        iconName="ChevronRight"
        iconPosition="right"
        className="min-w-[44px]"
        aria-label="Página siguiente"
      >
        <span className="hidden sm:inline">Siguiente</span>
      </Button>
      {}
      <div className="hidden md:flex items-center ml-4 text-sm text-muted-foreground">
        Página {currentPage} de {totalPages}
      </div>
    </div>
  );
};

export default PaginationControls;