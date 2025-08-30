import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ErrorState = ({ 
  error = "Error desconocido", 
  onRetry,
  showRetry = true 
}) => {
  const getErrorMessage = (error) => {
    if (typeof error === 'string') return error;
    if (error?.message) return error?.message;
    return "Ha ocurrido un error inesperado";
  };

  const getErrorIcon = (error) => {
    const errorMsg = getErrorMessage(error)?.toLowerCase();
    
    if (errorMsg?.includes('network') || errorMsg?.includes('conexión')) {
      return 'WifiOff';
    }
    if (errorMsg?.includes('404') || errorMsg?.includes('not found')) {
      return 'SearchX';
    }
    if (errorMsg?.includes('timeout')) {
      return 'Clock';
    }
    return 'AlertTriangle';
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-6">
      <div className="w-20 h-20 rounded-full bg-error/10 flex items-center justify-center">
        <Icon 
          name={getErrorIcon(error)} 
          size={32} 
          className="text-error" 
        />
      </div>
      <div className="text-center space-y-3 max-w-md">
        <h3 className="text-xl font-semibold text-foreground">
          ¡Oops! Algo salió mal
        </h3>
        
        <p className="text-muted-foreground">
          {getErrorMessage(error)}
        </p>
        
        <div className="text-sm text-muted-foreground bg-muted/50 rounded-lg p-3 border border-border">
          <p>
            No pudimos cargar los personajes de Rick y Morty. 
            Esto puede deberse a problemas de conexión o el servidor está temporalmente no disponible.
          </p>
        </div>
      </div>
      {showRetry && (
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="default"
            onClick={onRetry}
            iconName="RefreshCw"
            iconPosition="left"
          >
            Intentar de nuevo
          </Button>
          
          <Button
            variant="outline"
            onClick={() => window.location?.reload()}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Recargar página
          </Button>
        </div>
      )}
      {/* Additional Help */}
      <div className="text-center text-xs text-muted-foreground max-w-sm">
        <p>
          Si el problema persiste, verifica tu conexión a internet o 
          intenta nuevamente en unos minutos.
        </p>
      </div>
    </div>
  );
};

export default ErrorState;