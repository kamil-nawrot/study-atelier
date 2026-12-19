import {
	checkedOwnImageUrls,
	ownImageUrl,
	uploadOwnImage
} from '#lib/images/own-image-data/own-image-data.ts';
import { reportImageCheck } from '#lib/images/broken-images/broken-images.ts';
import type { ArtworkImageInput } from '#lib/catalogue/types/artwork-image-input.ts';
import type { StoredImage } from '#lib/images/types/stored-image.ts';
import { storedPalette } from '#lib/images/palette/palette.ts';
import type { Json } from '@study-atelier/database/database.types.ts';
import type { ImageRow } from '#lib/images/types/image-row.ts';

export const IMAGE_COLUMNS = [
	'source_wikidata_id',
	'source_image_file',
	'source_image_licence',
	'source_image_licence_url',
	'source_image_attribution',
	'own_image_path',
	'own_image_url',
	'image_width',
	'image_height'
] as const;

export const ARTWORK_IMAGE_COLUMNS = [...IMAGE_COLUMNS, 'album_image_path'] as const;

function sourceColumns(image: StoredImage | null): Partial<ImageRow> {
	if (image?.kind === 'album') {
		return {
			source_wikidata_id: image.wikidataId,
			source_image_licence: image.licence,
			source_image_licence_url: image.licenceUrl,
			source_image_attribution: image.attribution,
			album_image_path: image.path
		};
	}
	if (image?.kind !== 'commons') return {};
	return {
		source_wikidata_id: image.wikidataId,
		source_image_file: image.file,
		source_image_licence: image.licence,
		source_image_licence_url: image.licenceUrl,
		source_image_attribution: image.attribution
	};
}

export function imageColumns(image: StoredImage | null): ImageRow {
	return {
		source_wikidata_id: null,
		source_image_file: null,
		source_image_licence: null,
		source_image_licence_url: null,
		source_image_attribution: null,
		...sourceColumns(image),
		own_image_path: image?.kind === 'upload' ? image.path : null,
		own_image_url: image?.kind === 'url' ? image.url : null,
		image_width: image?.width ?? null,
		image_height: image?.height ?? null
	};
}

export function imageRecord(image: StoredImage): ImageRow & { id?: string } {
	return { ...imageColumns(image), ...(image.id ? { id: image.id } : {}) };
}

export function imageOf(
	row: ImageRow & { id?: string; palette?: Json | null; broken_at?: string | null }
): ArtworkImageInput | null {
	const size = { width: row.image_width, height: row.image_height };
	const id = row.id ? { id: row.id, ...(row.broken_at ? { broken: true as const } : {}) } : {};
	const colours = storedPalette(row.palette);
	const palette = colours ? { palette: colours } : {};
	if (row.own_image_path)
		return { kind: 'upload', path: row.own_image_path, ...size, ...id, ...palette };
	if (row.own_image_url) return { kind: 'url', url: row.own_image_url, ...size, ...id, ...palette };
	if (row.album_image_path && row.source_image_licence) {
		return {
			kind: 'album',
			path: row.album_image_path,
			wikidataId: row.source_wikidata_id,
			licence: row.source_image_licence,
			licenceUrl: row.source_image_licence_url,
			attribution: row.source_image_attribution,
			...size,
			...id,
			...palette
		};
	}
	if (row.source_wikidata_id && row.source_image_file) {
		return {
			kind: 'commons',
			wikidataId: row.source_wikidata_id,
			file: row.source_image_file,
			licence: row.source_image_licence,
			licenceUrl: row.source_image_licence_url,
			attribution: row.source_image_attribution,
			...size,
			...id,
			...palette
		};
	}
	return null;
}

export async function storedImage(
	image: ArtworkImageInput | null
): Promise<{ image: StoredImage | null; error?: undefined } | { error: string }> {
	if (image?.kind !== 'file') return { image };
	const upload = await uploadOwnImage(image.file);
	if (upload.error !== undefined) return { error: upload.error };
	return {
		image: {
			kind: 'upload',
			path: upload.path,
			width: image.width,
			height: image.height,
			...(image.id ? { id: image.id } : {})
		}
	};
}

export function uploadPath(image: ArtworkImageInput | null): string | null {
	return image?.kind === 'upload' ? image.path : null;
}

export async function withPreview(
	image: ArtworkImageInput | null
): Promise<ArtworkImageInput | null> {
	if (image?.kind !== 'upload') return image;
	return { ...image, previewUrl: await ownImageUrl(image.path) };
}

export async function withPreviews(
	images: (ArtworkImageInput | null)[]
): Promise<(ArtworkImageInput | null)[]> {
	const paths = images.map(uploadPath).filter((path): path is string => path !== null);
	if (paths.length === 0) return images;
	const { urls, missing } = await checkedOwnImageUrls(paths);
	for (const image of images) {
		if (image?.kind !== 'upload' || !image.id) continue;
		const broken = missing.includes(image.path);
		if (!broken && !urls.has(image.path)) continue;
		reportImageCheck(
			{ id: image.id, column: 'own_image_path', value: image.path, broken },
			image.broken === true
		);
	}
	return images.map((image) =>
		image?.kind === 'upload' ? { ...image, previewUrl: urls.get(image.path) } : image
	);
}
