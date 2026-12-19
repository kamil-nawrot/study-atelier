import { createDatabaseClient } from '@study-atelier/database/client.ts';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '$app/env/public';

export const supabase = createDatabaseClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
