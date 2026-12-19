<script lang="ts">
	import { Alert, Button } from '@study-atelier/ui';
	import { m } from '#lib/i18n/i18n.ts';
	import { signOutAndLeave } from '#lib/auth/sign-out/sign-out.ts';
	import AuthPanel from '#lib/auth/components/AuthPanel/AuthPanel.svelte';

	type Props = {
		email: string;
		error?: string;
	};

	let { email, error }: Props = $props();

	let signingOut = $state(false);

	async function submitSignOut(): Promise<void> {
		signingOut = true;
		await signOutAndLeave();
	}
</script>

<AuthPanel title={m.refusal.title}>
	{#if error}
		<Alert title={m.refusal.checkFailedTitle} tone="danger">
			{error}
		</Alert>
	{:else}
		<p>{m.refusal.body(email)}</p>
	{/if}
	<Button disabled={signingOut} fullWidth onclick={submitSignOut}>
		{signingOut ? m.menu.signingOut : m.menu.signOut}
	</Button>
</AuthPanel>
