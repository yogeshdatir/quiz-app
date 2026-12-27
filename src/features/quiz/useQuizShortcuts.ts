import { useEffect } from 'react';

type Shortcuts = {
  onChoose: (index: number) => void;
  onPrevious: () => void;
  onNext: () => void;
  onFlag: () => void;
};

export const useQuizShortcuts = ({
  onChoose,
  onPrevious,
  onNext,
  onFlag,
}: Shortcuts): void => {
  useEffect(() => {
    const handle = (e: KeyboardEvent): void => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.querySelector('[role="alertdialog"]')) return; // a dialog is open

      if (/^[1-9]$/.test(e.key)) onChoose(Number(e.key) - 1);
      else if (e.key === 'ArrowLeft') onPrevious();
      else if (e.key === 'ArrowRight') onNext();
      else if (e.key.toLowerCase() === 'm') onFlag();
      else return;

      e.preventDefault();
      e.stopPropagation(); // stops arrows from also changing the radio
    };

    window.addEventListener('keydown', handle, true);
    return () => window.removeEventListener('keydown', handle, true);
  });
};
