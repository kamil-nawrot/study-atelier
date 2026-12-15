<script lang="ts">
	import { onMount } from 'svelte';
	import { Alert, Button } from '@study-atelier/ui';
	import AuthLayout from '#lib/auth/components/AuthLayout/AuthLayout.svelte';
	import { m } from '#lib/i18n/i18n.ts';
	import {
		decideConsent,
		loadConsent,
		type ConsentRequest
	} from '#lib/mcp/consent-data/consent-data.ts';
	import { signInForConsentPath } from '#lib/mcp/consent-paths/consent-paths.ts';
	import { leaveForClient } from '#lib/mcp/leave-for-client/leave-for-client.ts';

	type Props = {
		authorizationId: string | null;
		signedIn: boolean;
	};

	let { authorizationId, signedIn }: Props = $props();

	let request = $state<ConsentRequest>();
	let error = $state<string>();
	let deciding = $state<'approve' | 'deny'>();

	onMount(async () => {
		if (!authorizationId || !signedIn) return;
		const result = await loadConsent(authorizationId);
		if ('redirectUrl' in result) leaveForClient(result.redirectUrl);
		else if ('error' in result) error = result.error;
		else request = result.request;
	});

	async function decide(approve: boolean): Promise<void> {
		if (!authorizationId) return;
		deciding = approve ? 'approve' : 'deny';
		error = undefined;
		const result = await decideConsent(authorizationId, approve);
		if ('error' in result) {
			error = result.error;
			deciding = undefined;
			return;
		}
		leaveForClient(result.redirectUrl);
	}
</script>

<AuthLayout lead={m.mcpConsent.lead} title={m.mcpConsent.title}>
	{#if error}
		<Alert title={m.mcpConsent.errorTitle} tone="danger">
			{error}
		</Alert>
	{/if}
	{#if !authorizationId}
		<Alert tone="warning">{m.mcpConsent.missing}</Alert>
	{:else if !signedIn}
		<p>{m.mcpConsent.signedOut}</p>
		<Button fullWidth href={signInForConsentPath(authorizationId)} variant="primary"
			>{m.signIn.submit}</Button
		>
	{:else if request}
		<div class="request">
			<p class="client">{m.mcpConsent.request(request.clientName)}</p>
			<p>{m.mcpConsent.account(request.email)}</p>
			<p class="caption">{m.mcpConsent.returnTo(request.redirectHost)}</p>
		</div>
		<div class="actions">
			<Button disabled={Boolean(deciding)} fullWidth onclick={() => decide(true)} variant="primary">
				{deciding === 'approve' ? m.mcpConsent.approving : m.mcpConsent.approve}
			</Button>
			<Button disabled={Boolean(deciding)} fullWidth onclick={() => decide(false)}>
				{deciding === 'deny' ? m.mcpConsent.denying : m.mcpConsent.deny}
			</Button>
		</div>
	{:else if !error}
		<p role="status">{m.mcpConsent.loading}</p>
	{/if}
</AuthLayout>

<style>
	.request,
	.actions {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-3);
	}

	.client {
		font-weight: var(--font-weight-medium);
	}
</style>
