export const getTimerColor = (secondsLeft: number | null): string => {
  if (secondsLeft === null) return '';
  if (secondsLeft <= 60) return 'border-red-400 text-red-400';
  if (secondsLeft <= 180) return 'border-amber-400 text-amber-400';
  return '';
};
