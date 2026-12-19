import { supabase } from '#lib/shared/data/supabase/supabase.ts';
import { adminCheckMessage } from '#lib/auth/errors/errors.ts';
import type { AdminCheck } from '#lib/auth/types/admin-check.ts';

export async function checkAdmin(): Promise<AdminCheck> {
	const { data, error } = await supabase.rpc('is_admin');
	if (error) return { admin: false, error: adminCheckMessage(error) };
	return data === true ? { admin: true } : { admin: false };
}
