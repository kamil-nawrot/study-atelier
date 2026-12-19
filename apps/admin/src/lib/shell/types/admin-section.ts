import type { LucideIcon } from '@lucide/svelte';

export type AdminSection = {
	route: '/(admin)/exhibits' | '/(admin)/feedback' | '/(admin)/announcements';
	label: string;
	icon: LucideIcon;
};
