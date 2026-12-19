<script lang="ts">
	import Megaphone from '@lucide/svelte/icons/megaphone';
	import { EmptyState } from '@study-atelier/ui';
	import { m } from '#lib/i18n/i18n.ts';
	import AdminLayout from '#lib/shell/AdminLayout/AdminLayout.svelte';
</script>

<AdminLayout title={m.menu.announcements}>
	<EmptyState icon={Megaphone} text={m.announcements.placeholder} />
</AdminLayout>
