import { supabase } from '#lib/shared/data/supabase/supabase.ts';
import { authErrorMessage } from '#lib/auth/errors/errors.ts';

export async function signIn(
	email: string,
	password: string,
	captchaToken?: string
): Promise<string | undefined> {
	const { error } = await supabase.auth.signInWithPassword({
		email,
		password,
		options: { captchaToken }
	});
	return error ? authErrorMessage(error) : undefined;
}

export async function signOut(): Promise<void> {
	await supabase.auth.signOut({ scope: 'local' });
}
