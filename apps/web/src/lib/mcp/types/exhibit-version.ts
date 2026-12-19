import type { ExhibitCuriosity } from '#lib/mcp/types/exhibit-curiosity.ts';

export type ExhibitVersion = {
	name: string;
	about: string;
	curiosities: ExhibitCuriosity[];
};
