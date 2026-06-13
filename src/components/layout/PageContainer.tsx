import type { ReactNode } from 'react';

interface PageContainerProps {
  sidebar: ReactNode;
  children: ReactNode;
}

export function PageContainer({ sidebar, children }: PageContainerProps) {
  return (
    <div className="app-shell">
      {sidebar}
      <main className="app-content">{children}</main>
    </div>
  );
}
