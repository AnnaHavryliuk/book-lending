import { Outlet } from 'react-router';
import { TopBar } from './TopBar';

export function AppLayout() {
  return (
    <>
      <TopBar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
