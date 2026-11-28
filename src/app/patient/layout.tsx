import { WorkspaceShell } from '@/components/workspace-shell';
import { requirePageRole } from '@/lib/session';

export const dynamic = 'force-dynamic';

export default async function Layout({ children }: { children: React.ReactNode }) {
  await requirePageRole('patient');
  return <WorkspaceShell role="patient">{children}</WorkspaceShell>;
}
