import { WorkspaceShell } from '@/components/workspace-shell';
import { requirePageRole } from '@/lib/session';

export const dynamic = 'force-dynamic';

export default async function Layout({ children }: { children: React.ReactNode }) {
  await requirePageRole('admin');
  return <WorkspaceShell role="admin">{children}</WorkspaceShell>;
}
