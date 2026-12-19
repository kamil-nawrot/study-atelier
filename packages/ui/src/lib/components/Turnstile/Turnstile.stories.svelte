<script lang="ts" module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Turnstile from './Turnstile.svelte';

	const { Story } = defineMeta({
		title: 'Components/Turnstile',
		component: Turnstile,
		tags: ['autodocs'],
		args: { sitekey: '1x00000000000000000000AA', language: 'en' }
	});
</script>

<Story name="Default" />

<Story name="Without a site key" args={{ sitekey: undefined }} />
