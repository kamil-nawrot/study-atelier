import type { Session } from '@supabase/supabase-js';
import {
	currentSession as sessionOf,
	watchSession as watchSessionOf
} from '@study-atelier/database/session.ts';
import { supabase } from '#lib/shared/data/supabase/supabase.ts';

export const SESSION_DEPENDENCY = 'supabase:auth';

export function currentSession(): Promise<Session | null> {
	return sessionOf(supabase);
}

export function watchSession(current: () => Session | null, onChange: () => void): () => void {
	return watchSessionOf(supabase, current, onChange);
}
