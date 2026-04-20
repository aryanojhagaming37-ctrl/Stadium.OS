import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: ReactNode;
  isDark: boolean;
  setIsDark: (val: boolean) => void;
  hideSidebar?: boolean;
}

export function Layout({ children, isDark, setIsDark, hideSidebar = false }: LayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden">
      {!hideSidebar && <Sidebar isDark={isDark} setIsDark={setIsDark} />}
      <main className="flex-1 overflow-auto bg-[#050507]">
        {children}
      </main>
    </div>
  );
}
