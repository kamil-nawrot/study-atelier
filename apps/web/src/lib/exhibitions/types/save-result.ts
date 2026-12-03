export type SaveResult = {
	revision?: number;
	conflict?: boolean;
	throttled?: boolean;
	rejected?: boolean;
	error?: string;
};
