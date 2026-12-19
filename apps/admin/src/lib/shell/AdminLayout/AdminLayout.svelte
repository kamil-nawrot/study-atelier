<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ProgressLine } from '@study-atelier/ui';
	import { navigating } from '$app/state';
	import { m } from '#lib/i18n/i18n.ts';
	import { signOutAndLeave } from '#lib/auth/sign-out/sign-out.ts';
	import AdminBottomBar from '#lib/shell/AdminBottomBar/AdminBottomBar.svelte';
	import AdminRail from '#lib/shell/AdminRail/AdminRail.svelte';

	type Props = {
		title: string;
		children: Snippet;
	};

	let { title, children }: Props = $props();

	let signingOut = $state(false);

	async function submitSignOut(): Promise<void> {
		signingOut = true;
		await signOutAndLeave();
	}
</script>

<svelte:head>
	<title>{m.app.pageTitle(title)}</title>
</svelte:head>

<div class="admin">
	<AdminRail onsignout={submitSignOut} {signingOut} />
	<div class="main">
		<header class="bar">
			<h1 class="heading">{title}</h1>
			{#if navigating.to}
				<ProgressLine />
			{/if}
		</header>
		<main class="content" aria-busy={navigating.to !== null}>
			{@render children()}
		</main>
	</div>
	<AdminBottomBar onsignout={submitSignOut} {signingOut} />
</div>

<style>
	.admin {
		--page-inline: var(--spacing-4);
		--bottom-bar-height: 56px;
		display: flex;
		min-height: 100dvh;
	}

	.main {
		display: flex;
		flex: 1;
		flex-direction: column;
		min-width: 0;
	}

	.bar {
		position: sticky;
		top: 0;
		z-index: 2;
		display: flex;
		box-sizing: content-box;
		align-items: center;
		height: var(--size-control);
		padding: var(--spacing-3) var(--page-inline);
		padding-top: calc(var(--spacing-3) + env(safe-area-inset-top));
		border-bottom: var(--border-width-hairline) solid var(--color-tag);
		background: var(--color-bg);
	}

	.heading {
		overflow: hidden;
		min-width: 0;
		white-space: nowrap;
		text-overflow: ellipsis;
	}

	.content {
		flex: 1;
		padding: var(--spacing-6) var(--page-inline)
			calc(var(--spacing-6) + var(--bottom-bar-height) + env(safe-area-inset-bottom));
	}

	@media (min-width: 768px) {
		.admin {
			--page-inline: var(--spacing-6);
		}

		.bar {
			padding: var(--spacing-4) var(--page-inline);
			padding-top: calc(var(--spacing-4) + env(safe-area-inset-top));
		}

		.content {
			padding-bottom: var(--spacing-6);
		}
	}
</style>
