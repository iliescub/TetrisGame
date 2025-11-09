import { useEffect } from 'react';

interface KeyboardHandlers {
  moveLeft: () => void;
  moveRight: () => void;
  softDrop: () => void;
  rotate: () => void;
  hardDrop: () => void;
  togglePause: () => void;
}

interface KeyboardOptions {
  disabled?: boolean;
}

export const useKeyboardControls = (handlers: KeyboardHandlers, options: KeyboardOptions = {}) => {
  const { moveLeft, moveRight, softDrop, rotate, hardDrop, togglePause } = handlers;
  const { disabled = false } = options;

  useEffect(() => {
    if (disabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowLeft':
          moveLeft();
          break;
        case 'ArrowRight':
          moveRight();
          break;
        case 'ArrowDown':
        event.preventDefault();  
        softDrop();
          break;
        case 'ArrowUp':
        event.preventDefault();  
        rotate();
          break;
        case ' ': {
          event.preventDefault();
          hardDrop();
          break;
        }
        case 'p':
        case 'P':
          togglePause();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [disabled, hardDrop, moveLeft, moveRight, rotate, softDrop, togglePause]);
};
