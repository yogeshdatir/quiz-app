import { useBlocker } from 'react-router';
import { ConfirmDialog } from './ConfirmDialog';

export const LeaveGuard = () => {
  const blocker = useBlocker(({ historyAction }) => historyAction === 'POP');

  return (
    <ConfirmDialog
      open={blocker.state === 'blocked'}
      title="Leave the test?"
      description="Your answers are saved, but the timer keeps running."
      confirmLabel="Leave for now"
      onConfirm={() => blocker.proceed?.()}
      onCancel={() => blocker.reset?.()}
    />
  );
};
