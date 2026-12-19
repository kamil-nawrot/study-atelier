import { redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { checkAdmin } from '#lib/auth/admin-data/admin-data.ts';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = async ({ parent }) => {
	const { session } = await parent();
	if (!session) redirect(307, resolve('/(auth)/sign-in'));
	return { session, adminCheck: await checkAdmin() };
};
