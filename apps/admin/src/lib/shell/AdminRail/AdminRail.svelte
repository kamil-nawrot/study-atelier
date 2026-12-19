<script lang="ts">
	import LogOut from '@lucide/svelte/icons/log-out';
	import { Icon, Logo } from '@study-atelier/ui';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { m } from '#lib/i18n/i18n.ts';
	import { isCurrent, sections } from '#lib/shell/sections/sections.ts';

	type Props = {
		signingOut: boolean;
		onsignout: () => void;
	};

	let { signingOut, onsignout }: Props = $props();
</script>

<nav class="rail" aria-label={m.menu.label}>
	<div class="logo">
		<Logo label={m.app.name} size="sm" />
	</div>
	<div class="menu">
		<div class="group">
			<p class="overline">{m.menu.label}</p>
			{#each sections as section (section.route)}
				<a
					class="item"
					aria-current={isCurrent(section, page.url.pathname) ? 'page' : undefined}
					href={resolve(section.route)}
				>
					<Icon icon={section.icon} size="sm" />
					<span>{section.label}</span>
				</a>
			{/each}
		</div>
		<button class="item sign-out" disabled={signingOut} onclick={onsignout} type="button">
			<Icon icon={LogOut} size="xs" />
			<span>{signingOut ? m.menu.signingOut : m.menu.signOut}</span>
		</button>
	</div>
</nav>

<style>
	.rail {
		display: none;
	}

	.logo {
		display: flex;
		box-sizing: content-box;
		align-items: center;
		height: var(--size-control);
		padding: var(--spacing-4);
		border-bottom: var(--border-width-hairline) solid var(--color-tag);
		color: var(--color-fg);
	}

	.menu {
		display: flex;
		flex: 1;
		flex-direction: column;
		justify-content: space-between;
		gap: var(--spacing-6);
		padding: var(--spacing-8) 0 var(--spacing-3);
	}

	.group {
		display: grid;
	}

	.overline {
		padding: 0 var(--spacing-4) var(--spacing-2);
	}

	.item {
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--spacing-3);
		min-height: var(--size-control);
		padding: 0 var(--spacing-4);
		border: none;
		background: transparent;
		color: var(--color-fg-muted);
		font: inherit;
		font-size: var(--font-size-sm);
		text-align: start;
		text-decoration: none;
		cursor: pointer;
	}

	.item:hover,
	.item[aria-current='page'] {
		color: var(--color-fg);
	}

	.item[aria-current='page'] {
		font-weight: var(--font-weight-medium);
	}

	.item[aria-current='page']::before {
		position: absolute;
		inset: var(--spacing-2) auto var(--spacing-2) 0;
		width: var(--border-width-base);
		background: var(--color-fg);
		content: '';
	}

	.item:focus-visible {
		outline: var(--border-width-base) dashed var(--color-fg);
		outline-offset: calc(-1 * var(--spacing-1));
	}

	.sign-out {
		color: var(--color-danger);
	}

	.sign-out:disabled {
		cursor: default;
	}

	@media (min-width: 768px) {
		.rail {
			position: sticky;
			top: 0;
			display: flex;
			flex: none;
			flex-direction: column;
			width: 216px;
			height: 100dvh;
			border-right: var(--border-width-base) solid var(--color-line);
		}
	}
</style>
