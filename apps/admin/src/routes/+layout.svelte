<script lang="ts">
	import { setUiMessages } from '@study-atelier/ui';
	import { onMount } from 'svelte';
	import { invalidate } from '$app/navigation';
	import { SESSION_DEPENDENCY, watchSession } from '#lib/auth/session-data/session-data.ts';
	import { m } from '#lib/i18n/i18n.ts';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	setUiMessages(m.ui);

	onMount(() =>
		watchSession(
			() => data.session,
			() => invalidate(SESSION_DEPENDENCY)
		)
	);
</script>

{@render children()}
