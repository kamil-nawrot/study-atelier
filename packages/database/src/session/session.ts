import type { Session, SupabaseClient } from '@supabase/supabase-js';

type AuthClient = Pick<SupabaseClient, 'auth'>;

export async function currentSession(client: AuthClient): Promise<Session | null> {
	const {
		data: { session }
	} = await client.auth.getSession();
	return session;
}

function sessionUser(session: Session | null | undefined): string | undefined {
	return session ? `${session.user.id} ${session.user.email ?? ''}` : undefined;
}

export function watchSession(
	client: AuthClient,
	current: () => Session | null,
	onChange: () => void
): () => void {
	const {
		data: { subscription }
	} = client.auth.onAuthStateChange((_event, session) => {
		if (sessionUser(session) !== sessionUser(current())) {
			onChange();
		}
	});
	return () => subscription.unsubscribe();
}
