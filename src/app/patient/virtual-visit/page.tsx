import { requirePageRole } from '@/lib/session';
import { DevicePreview } from '@/components/device-preview';

export default async function Page() {
  await requirePageRole('patient'); return <DevicePreview />; }
