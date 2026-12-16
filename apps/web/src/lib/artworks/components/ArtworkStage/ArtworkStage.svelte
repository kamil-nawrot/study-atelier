<script lang="ts">
	import ImagePlus from '@lucide/svelte/icons/image-plus';
	import { untrack } from 'svelte';
	import {
		ArtworkImage,
		Button,
		Icon,
		ImageCredit,
		NoImage,
		StageBackdrop
	} from '@study-atelier/ui';
	import { MediaQuery } from 'svelte/reactivity';
	import { page } from '$app/state';
	import type { ResolvedPathname } from '$app/types';
	import { checkCommonsImages } from '#lib/images/broken-images/broken-images.ts';
	import GiottoFly from '#lib/career/components/GiottoFly/GiottoFly.svelte';
	import FlipLinks from '#lib/artworks/components/FlipLinks/FlipLinks.svelte';
	import StageActions from '#lib/artworks/components/StageActions/StageActions.svelte';
	import StageGallery from '#lib/artworks/components/StageGallery/StageGallery.svelte';
	import type { ArtworkRecord } from '#lib/artworks/types/artwork-record.ts';
	import type { GlossaryTerm } from '#lib/glossary/types/glossary-term.ts';
	import {
		artworkImageCredit,
		artworkImageSource,
		artworkLargeSource,
		isTooLargeForLoupe
	} from '#lib/images/artwork-image/artwork-image.ts';
	import ImageViewer from '#lib/images/components/ImageViewer/ImageViewer.svelte';
	import Loupe from '#lib/images/components/Loupe/Loupe.svelte';
	import PaletteBand from '#lib/images/components/PaletteBand/PaletteBand.svelte';
	import { PaletteLoader } from '#lib/images/palette-loader/palette-loader.svelte.ts';
	import PinCard from '#lib/pins/components/PinCard/PinCard.svelte';
	import PinDialog from '#lib/pins/components/PinDialog/PinDialog.svelte';
	import PinMarkers from '#lib/pins/components/PinMarkers/PinMarkers.svelte';
	import { ensurePinCrops } from '#lib/pins/pin-crop/pin-crop.ts';
	import { refreshCareerOnFullImage } from '#lib/pins/full-image/full-image.ts';
	import { pinsOfImage } from '#lib/pins/pin-layout/pin-layout.ts';
	import type { Pin as PinRecord } from '#lib/pins/types/pin.ts';
	import PinEntryDialogs from '#lib/artworks/components/PinEntryDialogs/PinEntryDialogs.svelte';
	import { PinEntries } from '#lib/artworks/pin-entries/pin-entries.svelte.ts';
	import type { SymbolOption } from '#lib/symbols/types/symbol-option.ts';
	import { swipe } from '#lib/wall/flip/flip.ts';
	import type { FlipDirection } from '#lib/wall/types/flip-direction.ts';
	import { m } from '#lib/i18n/i18n.ts';

	type Props = {
		artwork: ArtworkRecord;
		editHref: string;
		glossary?: GlossaryTerm[];
		symbols?: SymbolOption[];
		pins: PinRecord[];
		focusPin?: string;
		showPinsOnOpen: boolean;
		loupeOnOpen: boolean;
		flipLinks?: Record<FlipDirection, ResolvedPathname | null>;
		onflip?: (direction: FlipDirection) => void;
		onstage?: (imageId: string | undefined) => void;
	};

	let {
		artwork,
		editHref,
		glossary,
		symbols,
		pins,
		focusPin,
		showPinsOnOpen,
		loupeOnOpen,
		flipLinks,
		onflip,
		onstage
	}: Props = $props();

	const pinEntries = new PinEntries(
		() => glossary ?? [],
		() => symbols ?? []
	);
	const allSymbols = $derived(pinEntries.symbols);
	const allTerms = $derived(pinEntries.terms);

	const STAGE_WIDTH = 960;
	const VIEWER_WIDTH = 1920;

	let viewer: ReturnType<typeof ImageViewer>;

	let shown = $state(0);
	let gallery = $derived(artwork.image ? [artwork.image, ...artwork.images] : []);
	let current = $derived(gallery[shown] ?? artwork.image);
	let image = $derived(artworkImageSource(current, STAGE_WIDTH));
	let fullImage = $derived(artworkImageSource(current, VIEWER_WIDTH));
	let credit = $derived(image ? artworkImageCredit(current) : undefined);
	let ratio = $derived(image?.width && image.height ? image.width / image.height : undefined);

	const mouse = new MediaQuery('(hover: hover) and (pointer: fine)');
	let frameWidth = $state(0);
	let loupeOn = $state(false);
	let large = $derived(artworkLargeSource(current));
	let loupeReady = $derived(large !== undefined && frameWidth > 0);
	let loupeActive = $derived(loupeOn && loupeReady && mouse.current);

	let showPins = $state(false);
	let paletteOn = $state(false);
	const palette = new PaletteLoader();

	let imageId = $derived(current?.id);
	let allPins = $derived(pins);
	let imagePins = $derived(pinsOfImage(allPins, imageId));
	let newPin = $state<{ x: number; y: number; viewWidth: number }>();
	let newPinOpen = $state(false);
	let entryNames = $derived(Object.fromEntries(allTerms.map((entry) => [entry.id, entry.name])));

	$effect.pre(() => {
		void artwork.id;
		const focused = pins.find((pin) => pin.id === focusPin);
		const focusedImage = focused ? gallery.findIndex((item) => item?.id === focused.imageId) : -1;
		shown = Math.max(focusedImage, 0);
		showPins = focusedImage >= 0 || untrack(() => showPinsOnOpen);
	});

	$effect.pre(() => {
		void artwork.id;
		void shown;
		loupeOn = untrack(() => loupeOnOpen);
	});

	$effect.pre(() => {
		void artwork.id;
		paletteOn = false;
		untrack(() => void palette.load(null));
	});

	$effect(() => {
		if (paletteOn) void palette.load(current);
	});

	$effect(() => {
		onstage?.(imageId);
	});

	function step(by: -1 | 1): void {
		shown = (shown + by + gallery.length) % gallery.length;
	}

	let alt = $derived(
		`${artwork.title}, ${artwork.authors.length > 0 ? artwork.authors.join(', ') : m.ui.unknownAuthor}`
	);

	function toggleLoupe(): void {
		if (loupeReady) loupeOn = !loupeOn;
	}

	function pickView(spot: { x: number; y: number; viewWidth: number }): void {
		newPin = spot;
		newPinOpen = true;
	}

	$effect(() => {
		ensurePinCrops(gallery, allPins);
	});

	function pinSaved(pin: PinRecord): void {
		allPins = [...allPins, pin];
		showPins = true;
		refreshCareerOnFullImage(
			pinsOfImage(allPins, pin.imageId).length,
			page.data.careerShown !== false
		);
	}
</script>

<figure
	style:--image-ratio={ratio}
	class="stage"
	class:flipping={flipLinks !== undefined}
	class:sized={ratio !== undefined}
	class:with-gallery={image !== undefined && gallery.length > 1}
	{@attach swipe((direction) => onflip?.(direction))}
>
	{#if flipLinks}
		<FlipLinks links={flipLinks} />
	{/if}
	{#if image}
		<StageBackdrop src={image.src} />
		<div class="mat">
			<div class="frame" bind:clientWidth={frameWidth}>
				<button
					class="open"
					aria-label={m.artworkView.openImage}
					onclick={() => viewer.open()}
					type="button"
				>
					<ArtworkImage
						{alt}
						height={image.height}
						onfailed={() => void checkCommonsImages([current])}
						sizes="(min-width: 768px) 60vw, 100vw"
						src={image.src}
						srcset={image.srcset}
						width={image.width}
					/>
				</button>
				<GiottoFly artwork={artwork.id} />
				{#if showPins}
					<PinMarkers card={pinCard} names={entryNames} pins={imagePins} />
				{/if}
				{#if paletteOn && palette.status !== 'unreadable' && palette.status !== 'idle'}
					<PaletteBand collecting={palette.status === 'loading'} colours={palette.colours} />
				{/if}
				{#if loupeActive && large}
					<Loupe
						image={image.src}
						large={large.src}
						onclose={() => (loupeOn = false)}
						onpick={pickView}
						sourceWidth={large.width}
					/>
				{/if}
			</div>
		</div>
		{#if credit}
			<ImageCredit label={m.artwork.creditLabel} text={credit} />
		{/if}
		<StageActions
			{loupeActive}
			{loupeReady}
			mouse={mouse.current}
			onloupe={toggleLoupe}
			paletteUnreadable={palette.status === 'unreadable'}
			pinCount={imagePins.length}
			tooLarge={isTooLargeForLoupe(current)}
			bind:paletteOn
			bind:showPins
		/>
		{#if gallery.length > 1}
			<StageGallery {gallery} bind:shown />
		{/if}
	{:else}
		<span class="mat">
			<span class="window">
				<NoImage />
			</span>
		</span>
		<div>
			<Button href={editHref}>
				<Icon icon={ImagePlus} size="sm" />
				{m.artworkView.addImage}
			</Button>
		</div>
	{/if}
</figure>

{#if imageId !== undefined && newPin}
	<PinDialog
		entries={allTerms}
		image={current}
		{imageId}
		onaddmeaning={pinEntries.addMeaning}
		ondeleted={() => {}}
		onnewsymbol={pinEntries.newSymbol}
		onnewterm={pinEntries.newTerm}
		onsaved={pinSaved}
		shownWidth={frameWidth}
		spot={newPin}
		symbols={allSymbols}
		view={newPin.viewWidth}
		bind:open={newPinOpen}
	/>
	<PinEntryDialogs entries={pinEntries} />
{/if}
{#snippet pinCard(pin: PinRecord)}
	<PinCard
		entry={allTerms.find((entry) => entry.id === pin.glossaryEntryId)}
		image={current}
		{pin}
		shownWidth={frameWidth}
		symbol={allSymbols.find((symbol) => symbol.id === pin.symbolId)}
	/>
{/snippet}

<ImageViewer bind:this={viewer} {alt} count={gallery.length} image={fullImage} onstep={step} />

<style>
	.stage {
		--size-gallery-thumb: 56px;
		--color-stage-bg: var(--color-bg);
		--color-stage-fg: var(--color-fg);
		--color-stage-fg-muted: var(--color-fg-muted);

		position: relative;
		display: grid;
		justify-items: center;
		align-content: center;
		gap: var(--spacing-3);
		padding: var(--spacing-6) var(--spacing-4);
		overflow: hidden;
		background: var(--color-stage-bg);
		color: var(--color-stage-fg-muted);
	}

	.stage > * {
		position: relative;
		z-index: 1;
	}

	.stage.flipping {
		padding-inline: var(--spacing-8);
		touch-action: pan-y pinch-zoom;
	}

	.open {
		display: block;
		max-width: 100%;
		padding: 0;
		border: none;
		background: none;
		cursor: var(--cursor-zoom-in);
	}

	.mat {
		display: block;
		padding: var(--spacing-2);
		background: var(--color-mat-bg);
	}

	.frame {
		position: relative;
	}

	.mat :global(img) {
		display: block;
		width: auto;
		max-width: 100%;
		height: auto;
		max-height: 60dvh;
		background: var(--color-mat-window);
	}

	.window {
		display: grid;
		width: min(320px, calc(100vw - 2 * var(--spacing-6)));
		aspect-ratio: 4 / 5;
	}

	.stage.with-gallery {
		padding-bottom: calc(var(--size-gallery-thumb) + 2 * var(--spacing-6));
	}

	@media (max-width: 767.98px) {
		.stage {
			--image-max-height: calc(100cqh - 2 * var(--spacing-2));

			container-type: size;
			padding-top: var(--spacing-12);
			height: calc(
				var(--artwork-max-height) - var(--spacing-6) - var(--heading-height) - var(--spacing-8)
			);
		}

		.mat :global(img) {
			max-width: calc(100cqw - 2 * var(--spacing-2));
			max-height: var(--image-max-height);
		}

		.sized .mat :global(img) {
			width: min(
				calc(100cqw - 2 * var(--spacing-2)),
				calc(var(--image-max-height) * var(--image-ratio))
			);
		}

		.window {
			width: auto;
			height: min(
				400px,
				calc(100cqh - var(--size-control) - var(--spacing-3) - 2 * var(--spacing-2))
			);
		}
	}

	@media (min-width: 768px) {
		.stage {
			container-type: size;
			padding: var(--spacing-6);
		}

		.stage.flipping {
			padding-inline: var(--spacing-12);
		}

		.mat {
			padding: var(--spacing-4) var(--spacing-4) var(--spacing-6);
		}

		.mat :global(img) {
			max-width: calc(100cqw - 2 * var(--spacing-4));
			max-height: calc(100cqh - var(--spacing-12) - var(--spacing-8));
		}

		.window {
			width: auto;
			height: calc(100cqh - var(--spacing-24) - var(--spacing-12));
		}
	}
</style>
