import { requirePageRole } from '@/lib/session';
import { demoAIEnabled } from '@/lib/ai-access';
import Workspace from './workspace';

export default async function Page() {
  await requirePageRole('patient');
  return <Workspace enabled={demoAIEnabled()} />;
}
