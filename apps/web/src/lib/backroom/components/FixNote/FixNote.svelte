<script lang="ts">
	import Check from '@lucide/svelte/icons/check';
	import Flag from '@lucide/svelte/icons/flag';
	import { Icon, TextButton } from '@study-atelier/ui';
	import { tick } from 'svelte';
	import { page } from '$app/state';
	import { fixSession } from '#lib/backroom/fix-session/fix-session.svelte.ts';
	import type { FormFlags } from '#lib/backroom/form-flags/form-flags.svelte.ts';
	import type { FixField } from '#lib/backroom/types/fix-field.ts';
	import { m } from '#lib/i18n/i18n.ts';

	type Props = {
		field: FixField;
		flags?: FormFlags;
	};

	let { field, flags }: Props = $props();

	let entry = $derived(fixSession.entryFor(page.url.pathname));
	let missing = $derived(
		entry?.field === field && (entry.flagIds ?? []).length === 0 ? entry.note : undefined
	);
	let notes = $derived(flags?.notes(field) ?? []);
	let focused = $derived(entry?.field === field);

	let box = $state<HTMLElement>();

	async function act(id: string, run: (id: string) => Promise<void>): Promise<void> {
		await run(id);
		await tick();
		const button =
			box?.querySelector<HTMLElement>(`[data-note="${id}"] button`) ??
			box?.querySelector<HTMLElement>('button');
		button?.focus();
	}

	function bringIntoView(element: HTMLElement): void {
		const smooth = matchMedia('(prefers-reduced-motion: no-preference)').matches;
		requestAnimationFrame(() =>
			element.scrollIntoView({ block: 'center', behavior: smooth ? 'smooth' : 'auto' })
		);
	}
</script>

{#if missing || notes.length > 0}
	<div
		bind:this={box}
		class="notes"
		{@attach (element) => (focused ? bringIntoView(element) : undefined)}
	>
		{#if missing}
			<p class="note">
				<Icon icon={Flag} size="sm" />
				<span class="body"><span class="text">{missing}</span></span>
			</p>
		{/if}
		{#each notes as note (note.id)}
			<div class="note" class:fixed={note.fixed} data-note={note.id}>
				<Icon icon={note.fixed ? Check : Flag} size="sm" />
				<span class="body">
					<span class="text">{note.fixed ? m.backroom.markedFixed : note.text}</span>
					{#if note.fixed}
						<TextButton
							disabled={flags?.busy === note.id}
							onclick={() => flags && act(note.id, (id) => flags.undo(id))}
						>
							{m.backroom.undo}
						</TextButton>
					{:else}
						<TextButton
							disabled={flags?.busy === note.id}
							onclick={() => flags && act(note.id, (id) => flags.markFixed(id))}
						>
							{m.backroom.markFixed}
						</TextButton>
					{/if}
					{#if flags?.failed?.id === note.id}
						<span class="error" role="alert">{flags.failed.text}</span>
					{/if}
				</span>
			</div>
		{/each}
	</div>
{/if}

<style>
	.notes {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-2);
	}

	.note {
		display: flex;
		align-items: flex-start;
		gap: var(--spacing-3);
		margin: 0;
		padding: var(--spacing-2) var(--spacing-3);
		border-left: var(--border-width-button) solid var(--color-highlight);
		background: var(--color-surface);
		color: var(--color-fg);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-sm);
	}

	.note.fixed {
		border-left-color: var(--color-line);
		color: var(--color-fg-muted);
	}

	.note > :global(svg) {
		flex: none;
		color: var(--color-highlight);
	}

	.note.fixed > :global(svg) {
		color: var(--color-fg-muted);
	}

	.body {
		display: flex;
		flex: 1;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--spacing-2) var(--spacing-3);
		min-width: 0;
	}

	.text {
		flex: 1 1 auto;
		min-width: 0;
	}

	.error {
		flex-basis: 100%;
		color: var(--color-danger);
		font-size: var(--font-size-xs);
	}
</style>
