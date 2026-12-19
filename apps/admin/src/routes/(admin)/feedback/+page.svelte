<script lang="ts">
	import Inbox from '@lucide/svelte/icons/inbox';
	import { EmptyState } from '@study-atelier/ui';
	import { m } from '#lib/i18n/i18n.ts';
	import AdminLayout from '#lib/shell/AdminLayout/AdminLayout.svelte';
</script>

<AdminLayout title={m.menu.feedback}>
	<EmptyState icon={Inbox} text={m.feedback.placeholder} />
</AdminLayout>
