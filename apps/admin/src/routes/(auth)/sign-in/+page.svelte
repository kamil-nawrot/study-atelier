<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { Alert, Button, Form, TextField, Turnstile } from '@study-atelier/ui';
	import { signIn } from '#lib/auth/account-data/account-data.ts';
	import AuthPanel from '#lib/auth/components/AuthPanel/AuthPanel.svelte';
	import { turnstileProps } from '#lib/auth/turnstile/turnstile.ts';
	import { validateEmail, validateRequiredPassword } from '#lib/auth/validation/validation.ts';
	import { m } from '#lib/i18n/i18n.ts';

	let email = $state('');
	let password = $state('');
	let emailError = $state<string>();
	let passwordError = $state<string>();
	let formError = $state<string>();
	let submitting = $state(false);
	let turnstile = $state<Turnstile>();

	async function submit(): Promise<void> {
		emailError = validateEmail(email);
		passwordError = validateRequiredPassword(password);
		formError = undefined;
		if (emailError || passwordError) return;

		submitting = true;
		formError = await signIn(email.trim(), password, await turnstile?.getToken());
		turnstile?.reset();
		if (formError) {
			submitting = false;
			return;
		}
		await goto(resolve('/(admin)/exhibits'), { invalidateAll: true });
	}
</script>

<AuthPanel lead={m.signIn.lead} title={m.signIn.title}>
	<Form onsubmit={submit}>
		{#if formError}
			<Alert title={m.signIn.errorTitle} tone="danger">
				{formError}
			</Alert>
		{/if}
		<TextField
			autocomplete="email"
			error={emailError}
			label={m.common.email}
			required
			type="email"
			bind:value={email}
		/>
		<TextField
			autocomplete="current-password"
			error={passwordError}
			label={m.common.password}
			required
			type="password"
			bind:value={password}
		/>
		<Turnstile {...turnstileProps} bind:this={turnstile} />
		<Button disabled={submitting} fullWidth type="submit" variant="primary">
			{submitting ? m.signIn.submitting : m.signIn.submit}
		</Button>
	</Form>
</AuthPanel>
