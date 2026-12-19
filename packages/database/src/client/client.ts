import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../database.types.ts';

export type DatabaseClient = SupabaseClient<Database>;

export function createDatabaseClient(url: string, publishableKey: string): DatabaseClient {
	return createClient<Database>(url, publishableKey);
}
