import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../AppIcon';

const ModalOverlay = ({ 
  isOpen = false, 
  onClose, 
  children, 
  title = "Modal",
  size = "default" // sm, default, lg, xl, full
}) => {
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  // Focus management
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      
      // Focus the modal after a brief delay to ensure it's rendered
      const timer = setTimeout(() => {
        if (modalRef?.current) {
          modalRef?.current?.focus();
        }
      }, 100);

      return () => clearTimeout(timer);
    } else if (previousFocusRef?.current) {
      previousFocusRef?.current?.focus();
    }
  }, [isOpen]);

  // Escape key handler
  useEffect(() => {
    const handleEscape = (event) => {
      if (event?.key === 'Escape' && isOpen) {
        onClose?.();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Backdrop click handler
  const handleBackdropClick = (event) => {
    if (event?.target === event?.currentTarget) {
      onClose?.();
    }
  };

  // Focus trap
  const handleKeyDown = (event) => {
    if (event?.key === 'Tab' && modalRef?.current) {
      const focusableElements = modalRef?.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabIndex="-1"])'
      );
      
      const firstElement = focusableElements?.[0];
      const lastElement = focusableElements?.[focusableElements?.length - 1];

      if (event?.shiftKey) {
        if (document.activeElement === firstElement) {
          event?.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          event?.preventDefault();
          firstElement?.focus();
        }
      }
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'max-w-md';
      case 'lg':
        return 'max-w-2xl';
      case 'xl':
        return 'max-w-4xl';
      case 'full':
        return 'max-w-full mx-4';
      default:
        return 'max-w-lg';
    }
  };

  if (!isOpen) return null;

  const modalContent = (
    <div 
      className="fixed inset-0 z-1000 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm transition-cosmic-slow" />
      
      {/* Modal Content */}
      <div 
        ref={modalRef}
        className={`
          relative w-full ${getSizeClasses()} max-h-[90vh] 
          bg-card border border-border rounded-lg cosmic-shadow-lg
          transform transition-cosmic-slow
          ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
          overflow-hidden
        `}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 
            id="modal-title" 
            className="text-lg font-semibold text-card-foreground"
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-cosmic text-muted-foreground hover:text-foreground"
            aria-label="Close modal"
          >
            <Icon name="X" size={20} />
          </button>
        </div>
        
        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          {children}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default ModalOverlay;