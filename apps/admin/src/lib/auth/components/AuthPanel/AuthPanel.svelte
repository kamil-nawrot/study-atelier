<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Logo } from '@study-atelier/ui';
	import { m } from '#lib/i18n/i18n.ts';

	type Props = {
		title: string;
		lead?: string;
		children: Snippet;
	};

	let { title, lead, children }: Props = $props();
</script>

<svelte:head>
	<title>{m.app.pageTitle(title)}</title>
</svelte:head>

<main class="auth">
	<section class="panel">
		<Logo label={m.app.name} size="sm" />
		<header class="header">
			<h1>{title}</h1>
			{#if lead}
				<p class="caption">{lead}</p>
			{/if}
		</header>
		{@render children()}
	</section>
</main>

<style>
	.auth {
		display: grid;
		place-items: center;
		min-height: 100dvh;
		padding: var(--spacing-6) var(--spacing-4);
	}

	.panel {
		display: grid;
		gap: var(--spacing-6);
		width: min(100%, 400px);
		color: var(--color-fg);
	}

	.header {
		display: grid;
		gap: var(--spacing-2);
	}
</style>
