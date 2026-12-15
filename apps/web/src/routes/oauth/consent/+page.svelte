<script lang="ts">
	import { page } from '$app/state';
	import { AUTHORIZATION_PARAM } from '#lib/mcp/consent-paths/consent-paths.ts';
	import ConsentView from '#lib/mcp/components/ConsentView/ConsentView.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<ConsentView
	authorizationId={page.url.searchParams.get(AUTHORIZATION_PARAM)}
	signedIn={Boolean(data.session)}
/>
