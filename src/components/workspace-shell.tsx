import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/sidebar-nav';
import { Header } from '@/components/header';
import type { Role } from '@/lib/session-token';

export function WorkspaceShell({ children, role }: { children: React.ReactNode; role: Role }) {
  return <SidebarProvider><Sidebar><SidebarNav role={role} /></Sidebar><SidebarInset><Header role={role} /><main id="main-content" className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8"><div className="mx-auto max-w-7xl"><aside className="mb-6 rounded-lg border border-primary/20 bg-secondary px-4 py-3 text-sm text-secondary-foreground"><strong>Demo workspace.</strong> Fictional data only. Changes are temporary; no real healthcare services are connected.</aside>{children}</div></main></SidebarInset></SidebarProvider>;
}
