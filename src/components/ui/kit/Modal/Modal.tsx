'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

import { styles } from './Modal.styles';

interface ModalContextType {
  isOpen: boolean;
  openModal: (content: React.ReactNode, title?: string) => void;
  closeModal: () => void;
  modalContent: React.ReactNode;
  modalTitle?: string;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [modalContent, setModalContent] = useState<React.ReactNode>(null);
  const [modalTitle, setModalTitle] = useState<string>();

  const openModal = (content: React.ReactNode, title?: string) => {
    setModalContent(content);
    setModalTitle(title);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setModalContent(null);
    setModalTitle(undefined);
  };

  return (
    <ModalContext.Provider value={{ 
      isOpen, 
      openModal, 
      closeModal, 
      modalContent, 
      modalTitle 
    }}>
      {children}
    </ModalContext.Provider>
  );
}

export const useModal = () => {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};

export interface ModalProps {
  isOpen: boolean;
  className?: string;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  description?: string;
  closeOnBackdropClick?: boolean;
}

export function Modal({
  isOpen,
  className,
  onClose,
  children,
  title,
  description,
  closeOnBackdropClick = true
}: ModalProps) {
  const slots = styles();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = 'var(--scrollbar-width, 0px)';
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.paddingRight = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.paddingRight = 'unset';
    };
  }, [isOpen]);

  const handleBackdropClick = useCallback((e: React.MouseEvent) => {
     if (closeOnBackdropClick && e.target === e.currentTarget) {
      onClose();
     }
  }, [onClose, closeOnBackdropClick]);

  const handleCloseClick = () => {
    onClose();
  }

  if (!isOpen) return null;

  return (
    <div 
      className={slots.base({ className })}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
    >
      <div className={slots.wrap()}>
        <div className={slots.close()}  onClick={handleCloseClick}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path   d="M0.292893 0.292893C0.683417 -0.0976311 1.31658 -0.0976311 1.70711 0.292893L7.99999 6.58578L14.2929 0.292893C14.6834 -0.0976313 15.3166 -0.0976307 15.7071 0.292894C16.0976 0.683418 16.0976 1.31658 15.7071 1.70711L9.41421 7.99999L15.7071 14.2929C16.0976 14.6834 16.0976 15.3166 15.7071 15.7071C15.3166 16.0976 14.6834 16.0976 14.2929 15.7071L7.99999 9.41421L1.70711 15.7071C1.31658 16.0976 0.683418 16.0976 0.292894 15.7071C-0.0976307 15.3166 -0.0976313 14.6834 0.292893 14.2929L6.58578 7.99999L0.292893 1.70711C-0.0976311 1.31658 -0.0976311 0.683417 0.292893 0.292893Z" fill="#787A80"/>
          </svg>
        </div>
        

        {title && (
          <div className={slots.title()}>
            {title}
          </div>
        )}

        {description && (
          <div className={slots.description()}>
            {description}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

export function ModalWithContext() {
  const { isOpen, closeModal, modalContent, modalTitle } = useModal();

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={closeModal}
      title={modalTitle}
    >
      {modalContent}
    </Modal>
  );
}