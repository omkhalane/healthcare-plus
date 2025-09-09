import { config } from 'dotenv';
config();

import '@/ai/flows/ai-symptom-checker.ts';
import '@/ai/flows/generate-clinical-notes.ts';
import '@/ai/flows/clinical-decision-support-alerts.ts';