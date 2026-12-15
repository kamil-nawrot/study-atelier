import { m } from '#lib/i18n/i18n.ts';
import { supabase } from '#lib/shared/data/supabase/supabase.ts';

export type ConsentRequest = {
	clientName: string;
	redirectHost: string;
	email: string;
};

export type ConsentResult =
	{ request: ConsentRequest } | { redirectUrl: string } | { error: string };

type Decision = { redirectUrl: string } | { error: string };

function hostOf(url: string): string {
	try {
		return new URL(url).host;
	} catch {
		return url;
	}
}

export async function loadConsent(authorizationId: string): Promise<ConsentResult> {
	const { data, error } = await supabase.auth.oauth.getAuthorizationDetails(authorizationId);
	if (error) return { error: m.mcpConsent.loadFailed };
	if (!('authorization_id' in data)) return { redirectUrl: data.redirect_url };
	return {
		request: {
			clientName: data.client.name || hostOf(data.redirect_uri),
			redirectHost: hostOf(data.redirect_uri),
			email: data.user.email
		}
	};
}

export async function decideConsent(authorizationId: string, approve: boolean): Promise<Decision> {
	const options = { skipBrowserRedirect: true };
	const { data, error } = approve
		? await supabase.auth.oauth.approveAuthorization(authorizationId, options)
		: await supabase.auth.oauth.denyAuthorization(authorizationId, options);
	if (error) return { error: m.mcpConsent.decideFailed };
	return { redirectUrl: data.redirect_url };
}
