<script lang="ts">
	import LogOut from '@lucide/svelte/icons/log-out';
	import { Icon } from '@study-atelier/ui';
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

<nav class="bottom-bar" aria-label={m.menu.bar}>
	{#each sections as section (section.route)}
		<a
			class="item"
			aria-current={isCurrent(section, page.url.pathname) ? 'page' : undefined}
			href={resolve(section.route)}
		>
			<Icon icon={section.icon} />
			<span class="label">{section.label}</span>
		</a>
	{/each}
	<button class="item" disabled={signingOut} onclick={onsignout} type="button">
		<Icon icon={LogOut} />
		<span class="label">{signingOut ? m.menu.signingOut : m.menu.signOut}</span>
	</button>
</nav>

<style>
	.bottom-bar {
		--label-size: 11px;
		--label-line: 1.2;
		--item-gap: 2px;
		--safe-bottom: env(safe-area-inset-bottom);
		position: fixed;
		inset: auto 0 0;
		z-index: 3;
		display: flex;
		height: calc(var(--bottom-bar-height) + var(--safe-bottom));
		padding-bottom: var(--safe-bottom);
		border-top: var(--border-width-hairline) solid var(--color-tag);
		background: var(--color-bg);
	}

	.item {
		position: relative;
		display: flex;
		flex: 1;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--item-gap);
		min-width: 0;
		padding: 0;
		border: none;
		background: transparent;
		color: var(--color-fg-muted);
		font: inherit;
		text-decoration: none;
		cursor: pointer;
	}

	.item[aria-current='page'] {
		color: var(--color-fg);
	}

	.item[aria-current='page']::before {
		position: absolute;
		inset: 0 25% auto;
		height: var(--border-width-base);
		background: var(--color-fg);
		content: '';
	}

	.label {
		overflow: hidden;
		max-width: 100%;
		font-size: var(--label-size);
		line-height: var(--label-line);
		white-space: nowrap;
		text-overflow: ellipsis;
	}

	.item[aria-current='page'] .label {
		font-weight: var(--font-weight-medium);
	}

	.item:focus-visible {
		outline: var(--border-width-base) dashed var(--color-fg);
		outline-offset: calc(-1 * var(--spacing-1));
	}

	@media (min-width: 768px) {
		.bottom-bar {
			display: none;
		}
	}
</style>
