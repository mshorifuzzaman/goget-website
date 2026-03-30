import { createClient } from '@base44/sdk';
import { appParams } from '@/lib/app-params';

const { token, functionsVersion, appBaseUrl } = appParams;

export const base44 = createClient({
  appId: "69be735060c3f9e90adcfedd",
  token,
  functionsVersion,
  requiresAuth: false,
  appBaseUrl
});
