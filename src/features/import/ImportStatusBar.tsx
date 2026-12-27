import type { ImportStatus } from '@/types';

export const ImportStatusBar = ({ status }: { status: ImportStatus }) => (
  <div>
    <p className="text-muted-foreground">
      {status.quizCount} quizzes, {status.questionCount} questions,{' '}
      {status.errors.length} errors
    </p>
    {status.errors.map(({ file, message }) => (
      <p key={file} role="alert" className="text-destructive">
        {file}: {message}
      </p>
    ))}
  </div>
);
