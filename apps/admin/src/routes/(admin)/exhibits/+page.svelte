<script lang="ts">
	import FileText from '@lucide/svelte/icons/file-text';
	import { EmptyState } from '@study-atelier/ui';
	import { m } from '#lib/i18n/i18n.ts';
	import AdminLayout from '#lib/shell/AdminLayout/AdminLayout.svelte';
</script>

<AdminLayout title={m.menu.exhibits}>
	<EmptyState icon={FileText} text={m.exhibits.placeholder} />
</AdminLayout>
