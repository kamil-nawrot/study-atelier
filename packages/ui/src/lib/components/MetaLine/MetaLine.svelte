<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	type Part = string | Snippet | null | undefined | false;

	type Props = HTMLAttributes<HTMLSpanElement> & {
		parts?: Part[];
		text?: string;
	};

	const SEPARATOR = ' · ';
	const SPACE = ' ';

	let { class: className, parts, text, ...rest }: Props = $props();

	let shown = $derived(
		(parts ?? text?.split(SEPARATOR) ?? []).filter(
			(part): part is string | Snippet => typeof part === 'function' || !!part
		)
	);
</script>

<span class={['meta-line', className]} {...rest}>
	<span class="parts">
		{#each shown as part, index (index)}
			{#if index > 0}{SPACE}{/if}<span class="part"
				>{#if index > 0}<span class="separator" aria-hidden="true">·{SPACE}</span
					>{/if}{#if typeof part === 'string'}{part}{:else}{@render part()}{/if}</span
			>
		{/each}
	</span>
</span>

<style>
	.meta-line {
		--meta-separator: calc(2 * var(--spacing-2) + 0.3em);

		display: inline-flex;
		max-width: calc(100% + var(--spacing-1));
		margin-inline-start: calc(-1 * var(--spacing-1));
		padding-inline-start: var(--spacing-1);
		overflow-x: clip;
	}

	.parts {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		min-width: 0;
		margin-inline-start: calc(-1 * var(--meta-separator));
	}

	.part {
		min-width: 0;
	}

	.part:first-child {
		padding-inline-start: var(--meta-separator);
	}

	.separator {
		display: inline-block;
		width: var(--meta-separator);
		text-align: center;
	}
</style>
