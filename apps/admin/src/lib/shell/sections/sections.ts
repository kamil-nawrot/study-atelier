import FileText from '@lucide/svelte/icons/file-text';
import Inbox from '@lucide/svelte/icons/inbox';
import Megaphone from '@lucide/svelte/icons/megaphone';
import { resolve } from '$app/paths';
import { m } from '#lib/i18n/i18n.ts';
import type { AdminSection } from '#lib/shell/types/admin-section.ts';

export const sections: AdminSection[] = [
	{ route: '/(admin)/exhibits', label: m.menu.exhibits, icon: FileText },
	{ route: '/(admin)/feedback', label: m.menu.feedback, icon: Inbox },
	{ route: '/(admin)/announcements', label: m.menu.announcements, icon: Megaphone }
];

export function isCurrent(section: AdminSection, pathname: string): boolean {
	const path = resolve(section.route);
	return pathname === path || pathname.startsWith(`${path}/`);
}
