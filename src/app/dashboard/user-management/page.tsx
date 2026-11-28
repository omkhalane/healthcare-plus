import { requirePageRole } from '@/lib/session';
import Workspace from './workspace';

export default async function Page() {
  await requirePageRole('admin');
  return <Workspace />;
}
