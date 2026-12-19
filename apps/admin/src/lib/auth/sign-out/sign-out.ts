import { goto } from '$app/navigation';
import { resolve } from '$app/paths';
import { signOut } from '#lib/auth/account-data/account-data.ts';

export async function signOutAndLeave(): Promise<void> {
	await signOut();
	await goto(resolve('/(auth)/sign-in'), { invalidateAll: true });
}
