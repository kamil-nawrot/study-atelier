<script lang="ts">
	import AdminRefusal from '#lib/auth/components/AdminRefusal/AdminRefusal.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
</script>

{#if data.adminCheck.admin}
	{@render children()}
{:else}
	<AdminRefusal email={data.session.user.email ?? ''} error={data.adminCheck.error} />
{/if}
