import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const projectUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
const publishableKey = process.env.EXPO_PUBLIC_SUPABASE_KEY?.trim();
const configured = projectUrl?.startsWith('https://') && publishableKey?.startsWith('sb_publishable_');

function setupClient() {
  if (!configured || !projectUrl || !publishableKey) {
    return null;
  }

  try {
    return createClient(projectUrl, publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
  } catch {
    return null;
  }
}

const supabase = setupClient();

export function getSupabase() {
  if (!supabase) {
    throw new Error('Add the Supabase Project URL and publishable key to .env, then restart Expo.');
  }

  return supabase;
}
