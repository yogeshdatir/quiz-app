import { Outlet } from 'react-router';
import { PageContainer } from './PageContainer';

export function FocusLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageContainer>
        <Outlet />
      </PageContainer>
    </div>
  );
}
