<script lang="ts">
	import { untrack } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { overlayScrollbar } from '@study-atelier/ui';
	import EventPanel from '#lib/timeline/components/EventPanel/EventPanel.svelte';
	import type { TimelineEvent } from '#lib/timeline/types/timeline-event.ts';

	type Props = {
		event: TimelineEvent | undefined;
		height: number;
		over: boolean;
		onclose: () => void;
		onwhole: (event: TimelineEvent) => void;
	};

	let { event, height, over, onclose, onwhole }: Props = $props();

	const wide = new MediaQuery('min-width: 768px');
	const reduced = new MediaQuery('prefers-reduced-motion: reduce');

	let leaving = $state<TimelineEvent>();
	let shown = $derived(event ?? leaving);
	let last: TimelineEvent | undefined;

	$effect.pre(() => {
		const current = event;
		untrack(() => {
			leaving = current === undefined && wide.current && !reduced.current ? last : undefined;
			last = current;
		});
	});

	function transitionend(transition: TransitionEvent): void {
		if (transition.target === transition.currentTarget && transition.propertyName === 'width') {
			leaving = undefined;
		}
	}
</script>

<aside
	style:max-height="{height}px"
	class:open={event !== undefined}
	class:over
	{@attach overlayScrollbar()}
	inert={event === undefined}
	ontransitionend={transitionend}
>
	{#if shown}
		{@const current = shown}
		<div class="inner">
			<EventPanel event={current} {onclose} onwhole={() => onwhole(current)} />
		</div>
	{/if}
</aside>

<style>
	aside {
		display: none;
		overflow-y: auto;
	}

	aside.open {
		display: block;
	}

	.inner {
		padding-inline: var(--content-bleed, 0px);
	}

	@media (min-width: 768px) {
		aside,
		aside.open {
			display: block;
			flex: none;
			box-sizing: border-box;
			align-self: stretch;
			overflow-x: hidden;
			width: 0;
			border-left: 0 solid var(--color-tag);
			background: var(--color-bg);
			visibility: hidden;
		}

		aside.open {
			width: 320px;
			border-left-width: var(--border-width-hairline);
			visibility: visible;
		}

		.inner {
			box-sizing: border-box;
			width: 320px;
			padding: var(--spacing-6) var(--spacing-4) var(--spacing-12);
		}

		.over {
			position: absolute;
			top: 0;
			right: 0;
			bottom: 0;
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		aside.open {
			animation: panel-in var(--duration-short) ease-out;
		}
	}

	@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
		aside,
		aside.open {
			animation: none;
			transition:
				width var(--duration-short) ease-out,
				border-left-width var(--duration-short) ease-out,
				visibility var(--duration-short);
		}
	}

	@keyframes panel-in {
		from {
			opacity: 0;
		}
	}
</style>
