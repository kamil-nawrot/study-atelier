import { readFileSync } from 'node:fs';

export const SUPABASE_URL = 'https://abcd.supabase.co';
export const IMAGE_HOST = 'https://images.mock.test';

const COMMONS_SIZES = {
	'Mona_Lisa.jpg': [4, 6],
	'The_Starry_Night.jpg': [4000, 3200],
	'Girl_with_a_Pearl_Earring.jpg': [4, 5],
	'Portrait_of_Leonardo.jpg': [3, 4],
	'Self-portrait_in_red_chalk.jpg': [2, 3]
};

const PALETTE = [
	['#7a5c3e', '#d9c3a0'],
	['#2f4858', '#86a8b8'],
	['#6b2d3c', '#e0a1a8'],
	['#3d5a40', '#b9cfa3'],
	['#4a3f6b', '#b5a7e0'],
	['#8a6a1f', '#ecd48f']
];

export function commonsSize(file) {
	return COMMONS_SIZES[file] ?? [4, 5];
}

export function imageSvg(seed, width = 4, height = 5) {
	let hash = 0;
	for (const char of String(seed)) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
	const [dark, light] = PALETTE[hash % PALETTE.length];
	const scale = width >= 100 ? 1 : 100;
	const w = width * scale;
	const h = height * scale;
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${dark}"/><stop offset="1" stop-color="${light}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/><circle cx="${w * 0.62}" cy="${h * 0.38}" r="${Math.min(w, h) * 0.18}" fill="${light}" fill-opacity="0.55"/></svg>`;
}

function extraImage() {
	return {
		source_wikidata_id: null,
		source_image_file: null,
		source_image_licence: null,
		source_image_licence_url: null,
		source_image_attribution: null,
		own_image_path: null,
		own_image_url: null,
		image_width: null,
		image_height: null
	};
}

function ownImage(number, width, height) {
	return {
		own_image_url: `${IMAGE_HOST}/own-${number}-${width}x${height}.svg`,
		image_width: width,
		image_height: height
	};
}

function commonsImage(file) {
	const [width, height] = commonsSize(file);
	return {
		source_wikidata_id: 'Q1',
		source_image_file: file,
		source_image_licence: 'Public domain',
		source_image_licence_url: 'https://example.com/licence',
		source_image_attribution: 'Example Artist',
		image_width: width,
		image_height: height
	};
}

const IMAGE_KEYS = [
	'source_wikidata_id',
	'source_image_file',
	'source_image_licence',
	'source_image_licence_url',
	'source_image_attribution',
	'own_image_path',
	'own_image_url',
	'image_width',
	'image_height'
];

function artwork(number, title, authors, year, era, extra = {}) {
	const { artwork_images: others = [], ...fields } = extra;
	const main = Object.fromEntries(
		Object.entries(fields).filter(([key]) => IMAGE_KEYS.includes(key))
	);
	const rest = Object.fromEntries(
		Object.entries(fields).filter(([key]) => !IMAGE_KEYS.includes(key))
	);
	const imageId = (position) =>
		`00000000-0000-4000-9000-${String(number).padStart(9, '0')}${String(position).padStart(3, '0')}`;
	const images = [
		...(Object.keys(main).length > 0 ? [{ position: 0, ...extraImage(), ...main }] : []),
		...others
	].map((image) => ({ id: imageId(image.position), ...image }));
	return {
		id: `00000000-0000-4000-8000-${String(number).padStart(12, '0')}`,
		record_number: number,
		title,
		year_from: null,
		year_to: year,
		year_approximate: false,
		era_code: era,
		author_unknown: authors.length === 0,
		type_code: 'painting',
		notes: null,
		favourite: false,
		want_to_see: false,
		deleted_at: null,
		artwork_values: authors.map((name, position) => ({
			position,
			category_values: { category_code: 'author', name }
		})),
		artwork_images: images,
		...rest
	};
}

function withValues(row, category, names) {
	const start = row.artwork_values.length;
	row.artwork_values.push(
		...names.map((name, index) => ({
			position: start + index,
			category_values: { category_code: category, name }
		}))
	);
	return row;
}

export const ARTWORKS = [
	withValues(
		withValues(
			withValues(
				withValues(
					withValues(
						artwork(1, 'Mona Lisa', ['Leonardo da Vinci'], 1503, 'early_modern', {
							...commonsImage('Mona_Lisa.jpg'),
							year_approximate: true,
							notes:
								'Sample note about the sfumato technique, see [Leonardo da Vinci](/atelier/values/author/author-leonardo-da-vinci) and compare [#0009 The Birth of Venus](/atelier/9).',
							artwork_field_entries: [
								{
									field_id: '00000000-0000-4000-8000-000000000403',
									text_value: 'Gombrich, s. 300'
								},
								{ field_id: '00000000-0000-4000-8000-000000000404', text_value: null }
							]
						}),
						'period',
						['Renaissance']
					),
					'style',
					['High Renaissance']
				),
				'material',
				['Oil on poplar']
			),
			'location',
			['Louvre']
		),
		'00000000-0000-4000-8000-000000000402',
		['portret', 'pejzaż']
	),
	artwork(2, 'The Starry Night', ['Vincent van Gogh'], 1889, 'modern', {
		...commonsImage('The_Starry_Night.jpg')
	}),
	withValues(
		artwork(3, 'Girl with a Pearl Earring', ['Johannes Vermeer'], 1665, 'early_modern', {
			...commonsImage('Girl_with_a_Pearl_Earring.jpg')
		}),
		'period',
		['Baroque']
	),
	artwork(4, 'Venus of Willendorf', [], -28000, 'prehistory', {
		...ownImage(4, 3, 4),
		type_code: 'sculpture'
	}),
	artwork(5, 'Bust of Nefertiti', ['Thutmose'], -1345, 'antiquity', {
		...ownImage(5, 4, 5),
		type_code: 'sculpture'
	}),
	artwork(6, 'Notre-Dame de Paris', ['Maurice de Sully', 'Jean de Chelles'], 1345, 'middle_ages', {
		...ownImage(6, 5, 4),
		year_from: 1163,
		type_code: 'architecture',
		artwork_images: [
			{ position: 1, ...extraImage(), ...ownImage(61, 3, 4) },
			{ position: 2, ...extraImage(), ...ownImage(62, 4, 3) }
		]
	}),
	artwork(7, 'The Kiss', ['Gustav Klimt'], 1908, 'modern', { ...ownImage(7, 1, 1) }),
	artwork(8, 'Campbell’s Soup Cans', ['Andy Warhol'], 1962, 'contemporary', {
		...ownImage(8, 4, 3)
	}),
	withValues(
		artwork(9, 'The Birth of Venus', ['Sandro Botticelli'], 1485, 'early_modern', {
			...ownImage(9, 3, 2)
		}),
		'period',
		['Renaissance']
	),
	artwork(10, 'Untitled study', ['Learner Example'], null, null, {})
];

export const ALBUM_MATCHES = [
	{ ...albumMatch(ARTWORKS[3]), album_entry: 'sample-album/blue-square' },
	{ ...albumMatch(ARTWORKS[1]), title: 'Red Circle' }
];

function albumMatch(row) {
	return { id: row.id, record_number: row.record_number, title: row.title, album_entry: null };
}

export const BROKEN_IMAGES = [
	{ number: 3, position: 0 },
	{ number: 6, position: 2 }
].map(({ number, position }) => {
	const row = ARTWORKS.find((candidate) => candidate.record_number === number);
	return { artwork_id: row.id, position };
});

const ARTWORK_PLACES = [
	[2, 'MoMA, New York'],
	[3, 'Mauritshuis'],
	[5, 'Neues Museum'],
	[6, 'Notre-Dame de Paris'],
	[7, 'Belvedere'],
	[9, 'Uffizi']
];

for (const [number, place] of ARTWORK_PLACES) {
	withValues(
		ARTWORKS.find((row) => row.record_number === number),
		'location',
		[place]
	);
}

function mapPlace(name, placeType, countryCode, point, city = null) {
	return {
		id: valueId('location', name),
		name,
		location_details: [
			{
				place_type: placeType,
				country_code: countryCode,
				latitude: point?.[0] ?? null,
				longitude: point?.[1] ?? null,
				city_id: city ? valueId('location', city) : null
			}
		]
	};
}

export const MAP_PLACES = [
	mapPlace('Belvedere', 'museum', 'AT', [48.19139, 16.38083]),
	mapPlace('Florencja', 'city', 'IT', [43.7696, 11.2558]),
	mapPlace('Haga', 'city', 'NL', [52.07667, 4.29861]),
	mapPlace('Louvre', 'museum', 'FR', null, 'Paryż'),
	mapPlace('Mauritshuis', 'museum', 'NL', null, 'Haga'),
	mapPlace('MoMA, New York', 'museum', 'US', null),
	mapPlace('Neues Museum', 'museum', 'DE', [52.52, 13.39778]),
	mapPlace('Notre-Dame de Paris', 'on_site', 'FR', null, 'Paryż'),
	mapPlace('Paryż', 'city', 'FR', [48.85661, 2.35222]),
	mapPlace('Uffizi', 'museum', 'IT', null, 'Florencja')
];

export const PLACE_SEARCH = [
	{
		item: 'http://www.wikidata.org/entity/Q188740',
		label: 'Museum of Modern Art',
		description: 'muzeum sztuki nowoczesnej w Nowym Jorku',
		coord: 'Point(-73.97778 40.76139)'
	},
	{
		item: 'http://www.wikidata.org/entity/Q1135626',
		label: 'MoMA PS1',
		description: 'muzeum sztuki współczesnej w Queens',
		coord: 'Point(-73.94694 40.74556)'
	}
];

const STUDY_SET = [
	[12, 'The Night Watch', 'Rembrandt', 1642, 'Baroque', 'Dutch Golden Age', [5, 4]],
	[13, 'Las Meninas', 'Diego Velázquez', 1656, 'Baroque', 'Spanish Golden Age', [6, 7]],
	[14, 'The Milkmaid', 'Johannes Vermeer', 1658, 'Baroque', 'Dutch Golden Age', [4, 5]],
	[
		15,
		'The Anatomy Lesson of Dr Nicolaes Tulp',
		'Rembrandt',
		1632,
		'Baroque',
		'Dutch Golden Age',
		[4, 3]
	],
	[16, 'Judith Beheading Holofernes', 'Caravaggio', 1599, 'Baroque', 'Caravaggism', [4, 3]],
	[17, 'The Last Supper', 'Leonardo da Vinci', 1498, 'Renaissance', 'High Renaissance', [2, 1]],
	[18, 'The School of Athens', 'Raphael', 1511, 'Renaissance', 'High Renaissance', [3, 2]],
	[19, 'Primavera', 'Sandro Botticelli', 1482, 'Renaissance', 'Early Renaissance', [3, 2]],
	[
		20,
		'The Arnolfini Portrait',
		'Jan van Eyck',
		1434,
		'Renaissance',
		'Early Netherlandish',
		[3, 4]
	],
	[21, 'Ginevra de’ Benci', 'Leonardo da Vinci', 1476, 'Renaissance', 'Early Renaissance', [1, 1]],
	[22, 'Impression, Sunrise', 'Claude Monet', 1872, 'Impressionism', 'Impressionism', [4, 3]],
	[
		23,
		'Luncheon of the Boating Party',
		'Pierre-Auguste Renoir',
		1881,
		'Impressionism',
		'Impressionism',
		[4, 3]
	],
	[24, 'Water Lilies', 'Claude Monet', 1906, 'Impressionism', 'Impressionism', [1, 1]],
	[25, 'The Dance Class', 'Edgar Degas', 1874, 'Impressionism', 'Impressionism', [6, 7]],
	[26, 'Bamboo in the Wind', 'Wu Zhen', 1350, 'Yuan', 'Literati', [1, 5]]
];

for (const [number, title, author, year, period, style, [width, height]] of STUDY_SET) {
	const era = year < 1789 ? 'early_modern' : 'modern';
	ARTWORKS.push(
		withValues(
			withValues(
				artwork(number, title, [author], year, era, ownImage(number, width, height)),
				'period',
				[period]
			),
			'style',
			[style]
		)
	);
}

const DAY = 24 * 60 * 60 * 1000;

function reviewCard(number, dueInDays, stability, state, lapses = 0) {
	const now = Date.now();
	return {
		artwork_id: ARTWORKS.find((row) => row.record_number === number).id,
		due: new Date(now + dueInDays * DAY).toISOString(),
		stability,
		difficulty: 5,
		state,
		reps: 3 + lapses,
		lapses,
		scheduled_days: Math.max(0, Math.round(stability)),
		learning_steps: 0,
		last_review: new Date(now - (lapses > 0 ? 1 : 6) * DAY).toISOString(),
		last_rating: state === 3 ? 1 : 3
	};
}

export const REVIEW_CARDS = [
	reviewCard(1, -1, 4, 2),
	reviewCard(2, -1, 21, 2),
	reviewCard(3, -2, 3, 3, 1),
	reviewCard(4, -1, 30, 2),
	reviewCard(5, 4, 12, 2),
	reviewCard(6, 0, 2, 2),
	reviewCard(7, -1, 40, 2),
	reviewCard(9, -1, 5, 2),
	reviewCard(12, 0, 1, 3, 2),
	reviewCard(13, 6, 10, 2),
	reviewCard(14, -3, 2, 3, 1),
	reviewCard(15, 0, 3, 2),
	reviewCard(16, 12, 25, 2),
	reviewCard(17, 0, 6, 2),
	reviewCard(18, 8, 14, 2),
	reviewCard(20, -1, 1, 3, 1)
];

for (const number of [1, 3, 4, 7])
	ARTWORKS.find((row) => row.record_number === number).favourite = true;

for (const number of [2, 5])
	ARTWORKS.find((row) => row.record_number === number).want_to_see = true;

export const TRASHED = [
	artwork(11, 'Discarded sketch', ['Learner Example'], 2020, 'contemporary', {
		...ownImage(11, 4, 5),
		deleted_at: '2026-01-01T10:00:00Z'
	})
];

const RELATIONS = [
	{ from: 1, to: 9, kind: 'reference' },
	{ from: 10, to: 1, kind: 'study' },
	{ from: 7, to: 1, kind: 'reference' },
	{ from: 8, to: 1, kind: 'reference' },
	{ from: 11, to: 1, kind: 'study' }
];

function relatedRow(number) {
	const row = [...ARTWORKS, ...TRASHED].find((candidate) => candidate.record_number === number);
	return {
		id: row.id,
		record_number: row.record_number,
		title: row.title,
		deleted_at: row.deleted_at
	};
}

for (const row of [...ARTWORKS, ...TRASHED]) {
	const number = row.record_number;
	row.outgoing_relations = RELATIONS.filter((relation) => relation.from === number).map(
		(relation) => ({ kind: relation.kind, artwork: relatedRow(relation.to) })
	);
	row.incoming_relations = RELATIONS.filter((relation) => relation.to === number).map(
		(relation) => ({ kind: relation.kind, artwork: relatedRow(relation.from) })
	);
}

export const ARTWORK_RELATIONS = RELATIONS.map(({ from, to, kind }) => ({
	kind,
	from_id: relatedRow(from).id,
	to_id: relatedRow(to).id
}));

export function valueId(category, name) {
	return `${category}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

export const AUTHOR_RELATIONS = [
	{ from: 'Gustav Klimt', to: 'Leonardo da Vinci', kind: 'influence' },
	{ from: 'Vincent van Gogh', to: 'Johannes Vermeer', kind: 'influence' },
	{ from: 'Johannes Vermeer', to: 'Leonardo da Vinci', kind: 'related' },
	{ from: 'Raphael', to: 'Pietro Perugino', kind: 'pupil' }
].map(({ from, to, kind }) => ({
	kind,
	from: { id: valueId('author', from), name: from },
	to: { id: valueId('author', to), name: to }
}));

export const VALUE_USAGE = [
	...new Map(
		ARTWORKS.flatMap((row) =>
			row.artwork_values.map(({ category_values: value }) => [
				valueId(value.category_code, value.name),
				{ id: valueId(value.category_code, value.name), ...value }
			])
		)
	).values()
].map((value) => ({
	...value,
	artwork_count: ARTWORKS.filter((row) =>
		row.artwork_values.some(
			({ category_values: used }) =>
				used.category_code === value.category_code && used.name === value.name
		)
	).length
}));

function firstValue(row, category) {
	return row.artwork_values.find(({ category_values: value }) => value.category_code === category)
		?.category_values;
}

function usage(pairs) {
	const counts = new Map();
	for (const pair of pairs) {
		const key = JSON.stringify(pair);
		counts.set(key, (counts.get(key) ?? 0) + 1);
	}
	return [...counts].map(([key, artwork_count]) => ({ ...JSON.parse(key), artwork_count }));
}

export const PERIOD_ERA_USAGE = usage(
	ARTWORKS.flatMap((row) => {
		const period = firstValue(row, 'period');
		return period && row.era_code
			? [{ period_id: valueId('period', period.name), era_code: row.era_code }]
			: [];
	})
);

export const AUTHOR_ERA_USAGE = [
	...ARTWORKS.filter((row) => !row.deleted_at)
		.flatMap((row) =>
			row.artwork_values
				.filter(({ category_values: value }) => value.category_code === 'author')
				.map(({ category_values: value }) => ({
					author_id: valueId('author', value.name),
					era_code: row.era_code,
					year: row.year_from ?? row.year_to
				}))
		)
		.filter((row) => row.era_code)
		.reduce((groups, row) => {
			const key = `${row.author_id} ${row.era_code}`;
			const group = groups.get(key) ?? {
				author_id: row.author_id,
				era_code: row.era_code,
				artwork_count: 0,
				oldest_year: null
			};
			group.artwork_count += 1;
			if (row.year !== null && (group.oldest_year === null || row.year < group.oldest_year)) {
				group.oldest_year = row.year;
			}
			return groups.set(key, group);
		}, new Map())
		.values()
];

export const STYLE_PERIOD_USAGE = usage(
	ARTWORKS.flatMap((row) => {
		const period = firstValue(row, 'period');
		const style = firstValue(row, 'style');
		return period && style
			? [{ style_id: valueId('style', style.name), period_id: valueId('period', period.name) }]
			: [];
	})
);

export const VALUE_DETAILS = {
	era_details: [
		{
			era_code: 'early_modern',
			summary:
				'From the discovery of America to the French Revolution: the Renaissance, the Baroque and the Rococo.',
			notes: '### What to look for\n\nLinear perspective, chiaroscuro and bodies built on anatomy.'
		}
	],
	author_details: [
		{ value_id: valueId('author', 'Andy Warhol'), sort_name: 'Warhol, Andy' },
		{ value_id: valueId('author', 'Gustav Klimt'), sort_name: 'Klimt, Gustav' },
		{ value_id: valueId('author', 'Vincent van Gogh'), sort_name: 'Gogh, Vincent van' },
		{
			value_id: valueId('author', 'Leonardo da Vinci'),
			summary: 'Painter, sculptor, engineer and student of nature; the master of sfumato.',
			notes: '**Key works:** Mona Lisa, The Last Supper, Lady with an Ermine.',
			birth_year: 1452,
			death_year: 1519,
			years_approximate: false,
			sort_name: 'Vinci, Leonardo da',
			...commonsImage('Portrait_of_Leonardo.jpg')
		}
	],
	location_details: [
		{
			value_id: valueId('location', 'Louvre'),
			summary: 'A former royal palace in Paris, a museum since 1793.',
			notes: null,
			country_code: 'FR',
			place_type: 'museum',
			latitude: null,
			longitude: null,
			city_id: valueId('location', 'Paryż')
		},
		{
			value_id: valueId('location', 'Paryż'),
			summary: null,
			notes: null,
			country_code: 'FR',
			place_type: 'city',
			latitude: 48.85661,
			longitude: 2.35222
		},
		{
			value_id: valueId('location', 'Notre-Dame de Paris'),
			summary: null,
			notes: null,
			country_code: 'FR',
			place_type: 'on_site',
			latitude: null,
			longitude: null,
			city_id: valueId('location', 'Paryż')
		},
		{
			value_id: valueId('location', 'Florencja'),
			summary: null,
			notes: null,
			country_code: 'IT',
			place_type: 'city',
			latitude: 43.7696,
			longitude: 11.2558
		},
		{
			value_id: valueId('location', 'Uffizi'),
			summary: null,
			notes: null,
			country_code: 'IT',
			place_type: 'museum',
			latitude: null,
			longitude: null,
			city_id: valueId('location', 'Florencja')
		},
		{
			value_id: valueId('location', 'Belvedere'),
			summary: null,
			notes: null,
			country_code: 'AT',
			place_type: 'museum',
			latitude: 48.19139,
			longitude: 16.38083
		}
	],
	period_details: [
		{
			value_id: valueId('period', 'Renaissance'),
			summary: 'The revival of antiquity in Italy: harmony, proportion and perspective.',
			notes:
				'To check: where does **Mannerism** end and the Baroque begin? Start with [#0009 The Birth of Venus](/atelier/9).'
		}
	]
};

export const CATALOGUE_MUSEUMS = [
	{ name: 'Luwr', alias: 'Louvre Museum', country_code: 'FR' },
	{ name: 'Prado', alias: 'Museo del Prado', country_code: 'ES' },
	{ name: 'Galeria Uffizi', alias: 'Uffizi Gallery', country_code: 'IT' },
	{ name: 'Muzeum Brytyjskie', alias: 'British Museum', country_code: 'GB' },
	{ name: 'Rijksmuseum', alias: null, country_code: 'NL' },
	{
		name: 'Muzeum Narodowe w Warszawie',
		alias: 'National Museum in Warsaw',
		country_code: 'PL'
	},
	{ name: 'Pradla Museum', alias: null, country_code: 'PL' }
];

export const ARTWORK_SEARCH = [
	{
		item: 'http://www.wikidata.org/entity/Q167605',
		title: 'The Milkmaid',
		file: 'http://commons.wikimedia.org/wiki/Special:FilePath/The%20Milkmaid.jpg',
		date: '1658-01-01T00:00:00Z/9',
		creators: 'Johannes Vermeer',
		creatorNames: 'Johannes Vermeer',
		creatorCount: '1',
		order: '0'
	}
];

export const PEOPLE = [
	{
		item: 'http://www.wikidata.org/entity/Q762',
		name: 'Leonardo da Vinci',
		file: 'http://commons.wikimedia.org/wiki/Special:FilePath/Portrait_of_Leonardo.jpg',
		born: '1452-04-15T00:00:00Z/11',
		died: '1519-05-02T00:00:00Z/11'
	},
	{
		item: 'http://www.wikidata.org/entity/Q2',
		name: 'Leonardo da Vinci (self-portrait)',
		file: 'http://commons.wikimedia.org/wiki/Special:FilePath/Self-portrait_in_red_chalk.jpg',
		born: '1452-01-01T00:00:00Z/9',
		died: '1519-01-01T00:00:00Z/9'
	}
];

export const USER = {
	id: '11111111-1111-4111-8111-111111111111',
	aud: 'authenticated',
	role: 'authenticated',
	email: 'learner@example.com',
	app_metadata: {},
	user_metadata: {},
	created_at: '2026-01-01T00:00:00Z'
};

export const PROFILE = {
	display_name: 'Anna',
	avatar_path: null,
	review_session_size: 20,
	review_new_per_day: 10,
	review_form: 'mixed',
	review_quiz_kinds: [
		'quiz_title',
		'quiz_image',
		'quiz_author',
		'quiz_style',
		'quiz_pin',
		'quiz_typed'
	],
	review_free: true,
	review_glossary_on: true,
	review_glossary_questions: 2,
	review_symbols_on: true,
	review_symbol_questions: 1,
	review_notes_on: true,
	review_note_questions: 1,
	review_pairs_on: true,
	review_pair_questions: 1,
	review_relations_on: true,
	review_relation_questions: 1,
	review_year_questions: true,
	review_order_questions: true,
	career_shown: true,
	rank_form: 'masculine',
	rank_seen: 5,
	view_show_pins: false,
	view_loupe_on: false,
	fetch_image: true,
	fetch_definition: true,
	fetch_forms: true,
	fetch_event: true,
	legal_version: '2026-10-26'
};

export function fakeSession() {
	return {
		access_token: 'fake-access-token',
		refresh_token: 'fake-refresh-token',
		token_type: 'bearer',
		expires_in: 3600,
		expires_at: Math.floor(Date.now() / 1000) + 24 * 3600,
		user: USER
	};
}

const FIGURE_CATEGORIES = ['ruler', 'patron', 'artist', 'scholar', 'sacred', 'myth'];

function glossaryEntry(
	number,
	name,
	category,
	definition,
	forms = [],
	article = null,
	{ synonyms = [], sortName = null, figure = {}, kind = null } = {}
) {
	return {
		id: `00000000-0000-4000-9000-${String(number).padStart(12, '0')}`,
		owner_id: USER.id,
		name,
		kind: kind ?? (FIGURE_CATEGORIES.includes(category) ? 'figure' : 'term'),
		category,
		definition,
		synonyms,
		forms,
		sort_name: sortName,
		source_title: article,
		source_url: article ? `https://pl.wikipedia.org/wiki/${encodeURIComponent(article)}` : null,
		source_licence: article ? 'CC BY-SA 4.0' : null,
		source_fetched_on: article ? '2026-10-17' : null,
		birth_year: null,
		death_year: null,
		years_approximate: false,
		country: null,
		source_wikidata_id: null,
		source_image_file: null,
		source_image_licence: null,
		source_image_licence_url: null,
		source_image_attribution: null,
		own_image_path: null,
		own_image_url: null,
		image_width: null,
		image_height: null,
		...figure,
		created_at: '2026-10-17T06:00:00Z',
		updated_at: '2026-10-17T06:00:00Z'
	};
}

function visit(
	number,
	place,
	placeType,
	countryCode,
	visitedOn,
	precision,
	notes,
	numbers,
	trip = {}
) {
	return {
		id: `00000000-0000-4000-8000-000000000${String(500 + number)}`,
		kind: trip.kind ?? 'visit',
		place_id: valueId('location', place),
		visited_on: visitedOn,
		ends_on: trip.endsOn ?? null,
		trip_id: trip.tripId ?? null,
		date_precision: precision,
		notes,
		category_values: {
			name: place,
			location_details: placeType ? [{ place_type: placeType, country_code: countryCode }] : []
		},
		visit_artworks: numbers.map((artworkNumber) => ({
			artwork_id: `00000000-0000-4000-8000-${String(artworkNumber).padStart(12, '0')}`
		}))
	};
}

export const VISITS = [
	visit(
		1,
		'Louvre',
		'museum',
		'FR',
		'2026-10-12',
		'day',
		'Tłum przed [#0001 Mona Lisa](/atelier/1), ale warto było podejść bliżej. Skrzydło Richelieu prawie puste, a w salach holenderskich spokój i światło z okien.',
		[1, 3, 9, 6, 7],
		{ tripId: '00000000-0000-4000-8000-000000000505' }
	),
	visit(
		5,
		'Paryż',
		'city',
		'FR',
		'2026-10-10',
		'day',
		'Pięć dni spacerów: Marais, wyspy na Sekwanie i wieczory nad rzeką.',
		[6],
		{ kind: 'trip', endsOn: '2026-10-14' }
	),
	visit(
		2,
		'Notre-Dame de Paris',
		'on_site',
		'FR',
		'2026-08-01',
		'month',
		'Po rekonstrukcji: rozeta południowa i nowa sygnaturka.',
		[6]
	),
	visit(3, 'Belvedere', 'museum', 'AT', '2026-03-07', 'day', null, []),
	visit(
		4,
		'Uffizi',
		'museum',
		'IT',
		'2019-01-01',
		'year',
		'Pierwsza wizyta we Florencji, prawie nic nie pamiętam poza Botticellim.',
		[9]
	)
];

for (const name of ['Paryż', 'Florencja']) {
	if (VALUE_USAGE.some((row) => row.id === valueId('location', name))) continue;
	VALUE_USAGE.push({
		id: valueId('location', name),
		category_code: 'location',
		name,
		artwork_count: 0,
		visit_count: 0
	});
}

for (const visit of VISITS) {
	const name = visit.category_values.name;
	const id = valueId('location', name);
	let usage = VALUE_USAGE.find((row) => row.id === id);
	if (!usage) {
		usage = { id, category_code: 'location', name, artwork_count: 0, visit_count: 0 };
		VALUE_USAGE.push(usage);
	}
	usage.visit_count = (usage.visit_count ?? 0) + 1;
}

for (const row of ARTWORKS) {
	row.visit_artworks = VISITS.filter((visit) =>
		visit.visit_artworks.some((seen) => seen.artwork_id === row.id)
	).map((visit) => ({ visit_id: visit.id }));
}

function artworkId(number) {
	return `00000000-0000-4000-8000-${String(number).padStart(12, '0')}`;
}

function textBlock(...paragraphs) {
	return {
		type: 'textBlock',
		content: paragraphs.map((text) => ({
			type: 'paragraph',
			content: [{ type: 'text', text }]
		}))
	};
}

const symbolId = (number) => `00000000-0000-4000-b000-${String(number).padStart(12, '0')}`;
const meaningId = (symbol, position) =>
	`00000000-0000-4000-b100-${String(symbol * 10 + position).padStart(12, '0')}`;

function symbolBlock(number, meaningPosition = null, extra = {}) {
	return {
		type: 'symbol',
		attrs: {
			symbolId: symbolId(number),
			...(meaningPosition === null ? {} : { meaningId: meaningId(number, meaningPosition) }),
			...extra
		}
	};
}

function artworkBlock(number, caption, note = false, extra = {}) {
	return {
		type: 'artwork',
		attrs: { artworkId: artworkId(number), note, ...extra },
		...(caption ? { content: [{ type: 'text', text: caption }] } : {})
	};
}

function closeUpBlock(number, x, y, viewWidth) {
	return {
		type: 'closeUp',
		attrs: { artworkId: artworkId(number), imageId: null, x, y, viewWidth }
	};
}

function set(...items) {
	return { type: 'set', content: items };
}

function row(...blocks) {
	return {
		type: 'columns',
		content: blocks.map((block) => ({ type: 'column', content: [block] }))
	};
}

const NO_POSTER = {
	cover_artwork_id: null,
	cover_image_id: null,
	cover_x: null,
	cover_y: null,
	cover_zoom: null,
	cover_grayscale: 0,
	cover_sepia: 0,
	cover_brightness: 100,
	cover_contrast: 100,
	cover_saturate: 100
};

function exhibition(index, title, blocks, numbers, deletedAt = null, poster = {}) {
	return {
		id: `00000000-0000-4000-8000-0000000004${String(index).padStart(2, '0')}`,
		owner_id: USER.id,
		title,
		document: {
			type: 'doc',
			content: [...blocks, { type: 'textBlock', content: [{ type: 'paragraph' }] }]
		},
		format: 1,
		revision: 3,
		deleted_at: deletedAt,
		created_at: '2026-11-01T10:00:00Z',
		updated_at: '2026-11-0' + index + 'T10:00:00Z',
		...NO_POSTER,
		...poster,
		exhibition_artworks: numbers.map((number, position) => ({
			artwork_id: artworkId(number),
			position
		}))
	};
}

export const EXHIBITIONS = [
	exhibition(
		1,
		'Światło i cień',
		[
			{
				type: 'heading',
				attrs: { level: 2 },
				content: [{ type: 'text', text: 'Od Leonarda do Vermeera' }]
			},
			{
				type: 'textBlock',
				content: [
					{
						type: 'heading',
						attrs: { level: 3 },
						content: [{ type: 'text', text: 'Światło jako narzędzie' }]
					},
					...textBlock(
						'Światło prowadzi wzrok tam, gdzie malarz chce go zatrzymać. U Leonarda rozpuszcza kontury, u Vermeera zamienia zwykłą sień w scenę.'
					).content
				]
			},
			artworkBlock(1, 'Sfumato: cień rozpuszcza kontur policzka.', false, { palette: true }),
			{ type: 'divider', attrs: { line: true } },
			row(artworkBlock(3, ''), {
				type: 'term',
				attrs: { termId: '00000000-0000-4000-9000-000000000007', valign: 'middle' }
			}),
			row(artworkBlock(9, ''), symbolBlock(1, null, { valign: 'middle' })),
			row(symbolBlock(2, 1), symbolBlock(4)),
			{
				type: 'quote',
				content: [
					{
						type: 'paragraph',
						content: [{ type: 'text', text: 'Malarstwo to poezja, którą się widzi.' }]
					}
				]
			},
			row(
				artworkBlock(3, 'Okno po lewej stronie i cały świat po prawej.', true),
				{ type: 'divider', attrs: { line: true } },
				closeUpBlock(3, 0.3, 0.4, 0.35)
			),
			row(artworkBlock(1, 'Portret na lewej połowie strony.'), { type: 'divider' }),
			row(
				artworkBlock(1, 'Trzy szczegóły jednego portretu.'),
				set(
					closeUpBlock(1, 0.5, 0.3, 0.25),
					closeUpBlock(1, 0.4, 0.6, 0.3),
					closeUpBlock(1, 0.6, 0.8, 0.2)
				)
			),
			set(
				artworkBlock(1, '', false, { paletteOnly: true }),
				artworkBlock(3, '', false, { paletteOnly: true })
			),
			{ type: 'divider' },
			textBlock('Na końcu zostaje pytanie: czy światło jest tematem, czy tylko narzędziem?')
		],
		[1, 3, 9]
	),
	exhibition(2, 'Portrety kobiet', [textBlock('Notatki w przygotowaniu.')], [9]),
	exhibition(3, 'Pejzaż włoski', [], []),
	exhibition(5, 'Martwa natura w Niderlandach', [textBlock('Szkic wystawy.')], [7]),
	exhibition(
		6,
		'Barok rzymski',
		[textBlock('Szkic wystawy.'), artworkBlock(26, 'Wysoki zwój.')],
		[3, 26],
		null,
		{
			cover_artwork_id: artworkId(26),
			cover_x: 0.5,
			cover_y: 0.3,
			cover_zoom: 1.6,
			cover_sepia: 40,
			cover_contrast: 115
		}
	)
];

export const ARCHIVED_EXHIBITIONS = [
	exhibition(
		4,
		'Pejzaże północy',
		[textBlock('Nieużywana wystawa.')],
		[6, 7],
		'2026-11-05T09:00:00Z'
	)
];

export const TIMELINE_EVENTS = [
	{
		id: '00000000-0000-4000-8000-000000000301',
		owner_id: USER.id,
		name: 'Odkrycie Ameryki',
		year_from: null,
		year_to: 1492,
		year_approximate: false,
		description: 'Wyprawa Kolumba dociera do wysp karaibskich.',
		created_at: '2026-10-20T00:00:00Z',
		updated_at: '2026-10-20T00:00:00Z'
	},
	{
		id: '00000000-0000-4000-8000-000000000302',
		owner_id: USER.id,
		name: 'Wystąpienie Lutra i początek reformacji w Wittenberdze',
		year_from: null,
		year_to: 1517,
		year_approximate: false,
		description: null,
		created_at: '2026-10-20T00:00:00Z',
		updated_at: '2026-10-20T00:00:00Z'
	},
	{
		id: '00000000-0000-4000-8000-000000000303',
		owner_id: USER.id,
		name: 'Sobór trydencki',
		year_from: 1545,
		year_to: 1563,
		year_approximate: false,
		description: null,
		created_at: '2026-10-20T00:00:00Z',
		updated_at: '2026-10-20T00:00:00Z'
	},
	{
		id: '00000000-0000-4000-8000-000000000304',
		owner_id: USER.id,
		name: 'Wojna trzydziestoletnia',
		year_from: 1618,
		year_to: 1648,
		year_approximate: false,
		description: 'Wojna religijna i polityczna w Europie Środkowej.',
		created_at: '2026-10-20T00:00:00Z',
		updated_at: '2026-10-20T00:00:00Z'
	},
	{
		id: '00000000-0000-4000-8000-000000000305',
		owner_id: USER.id,
		name: 'Odsiecz wiedeńska',
		year_from: null,
		year_to: 1683,
		year_approximate: false,
		description: null,
		created_at: '2026-10-20T00:00:00Z',
		updated_at: '2026-10-20T00:00:00Z'
	},
	{
		id: '00000000-0000-4000-8000-000000000306',
		owner_id: USER.id,
		name: 'Rewolucja przemysłowa',
		year_from: 1760,
		year_to: 1840,
		year_approximate: true,
		description: null,
		created_at: '2026-10-20T00:00:00Z',
		updated_at: '2026-10-20T00:00:00Z'
	},
	{
		id: '00000000-0000-4000-8000-000000000307',
		owner_id: USER.id,
		name: 'Rewolucja francuska',
		year_from: 1789,
		year_to: 1799,
		year_approximate: false,
		description: null,
		created_at: '2026-10-20T00:00:00Z',
		updated_at: '2026-10-20T00:00:00Z'
	},
	{
		id: '00000000-0000-4000-8000-000000000308',
		owner_id: USER.id,
		name: 'Wojny napoleońskie',
		year_from: 1803,
		year_to: 1815,
		year_approximate: false,
		description: null,
		created_at: '2026-10-20T00:00:00Z',
		updated_at: '2026-10-20T00:00:00Z'
	}
];

export const GLOSSARY_ENTRIES = [
	glossaryEntry(
		1,
		'Abakus',
		'architecture',
		'Kwadratowa płyta na szczycie głowicy kolumny, na której opiera się belkowanie.',
		['abakusa'],
		'Abakus (architektura)'
	),
	glossaryEntry(
		2,
		'Apsyda',
		'architecture',
		'Półkolista lub wieloboczna część budowli zamykająca nawę, zwykle od wschodu. W apsydzie stawiano ołtarz główny.',
		['apsydy', 'apsydzie'],
		'Apsyda'
	),
	glossaryEntry(
		3,
		'Chiaroscuro',
		'painting',
		'Budowanie bryły i nastroju silnym kontrastem światła i cienia.',
		[],
		'Chiaroscuro',
		{ synonyms: ['światłocień'] }
	),
	glossaryEntry(
		4,
		'Contrapposto',
		'sculpture',
		'Ułożenie postaci z ciężarem ciała na jednej nodze, przez co biodra i barki ustawiają się przeciwnie.',
		[],
		'Contrapposto'
	),
	glossaryEntry(
		5,
		'Fresk',
		'technique',
		'Malowanie farbami wodnymi na świeżym, mokrym tynku, z którym barwnik trwale się wiąże.',
		['fresku', 'freski'],
		'Fresk'
	),
	glossaryEntry(
		6,
		'Giorgio Vasari',
		'artist',
		'Włoski malarz, architekt i pisarz, autor „Żywotów najsławniejszych malarzy, rzeźbiarzy i architektów”.',
		[],
		'Giorgio Vasari',
		{
			sortName: 'Vasari, Giorgio',
			figure: {
				birth_year: 1511,
				death_year: 1574,
				country: 'Włochy',
				own_image_url: `${IMAGE_HOST}/own-vasari-480x600.svg`,
				image_width: 480,
				image_height: 600
			}
		}
	),
	glossaryEntry(
		7,
		'Sfumato',
		'technique',
		'Technika malarska polegająca na miękkim, zamglonym przechodzeniu jednych barw w drugie.',
		['sfumata'],
		'Sfumato'
	),
	glossaryEntry(
		8,
		'Tympanon',
		'architecture',
		'Trójkątne lub półkoliste pole ściany nad wejściem albo w szczycie budowli, ograniczone gzymsem lub łukiem. W architekturze antycznej wypełniało szczyt świątyni, w romańskiej i gotyckiej zdobi portale kościołów, najczęściej płaskorzeźbą z Chrystusem w majestacie albo Sądem Ostatecznym.',
		['tympanonu', 'tympanonie', 'tympanonem', 'tympany', 'tympanonów'],
		'Tympanon',
		{ synonyms: ['tympan'] }
	),
	glossaryEntry(
		9,
		'Wanitas',
		'general',
		'Motyw w sztuce przypominający o przemijaniu i marności życia, często czaszka, zgaszona świeca albo przekwitający kwiat.',
		[],
		null
	),
	...[
		['Akwarela', 'technique'],
		['Barok', 'general'],
		['Cornice', 'architecture'],
		['Diptyk', 'painting'],
		['Filar', 'architecture'],
		['Gotyk', 'general'],
		['Impasto', 'technique'],
		['Kariatyda', 'sculpture'],
		['Lawowanie', 'technique'],
		['Mozaika', 'general'],
		['Nawa', 'architecture'],
		['Pastel', 'technique']
	].map(([name, category], index) =>
		glossaryEntry(
			10 + index,
			name,
			category,
			`${name}: krótka definicja do zrzutów ekranu.`,
			name === 'Nawa' ? ['nawy', 'nawie', 'nawę', 'nawą'] : []
		)
	),
	glossaryEntry(
		40,
		'Hodegetria',
		'iconography',
		'Typ ikonograficzny Matki Boskiej, która wskazuje dłonią Dzieciątko na swoim ręku jako drogę zbawienia.',
		[],
		'Hodegetria'
	),
	glossaryEntry(
		41,
		'Ramzes II',
		'ruler',
		'Faraon z XIX dynastii, budowniczy świątyń w Abu Simbel i Ramesseum.',
		[],
		'Ramzes II Wielki'
	),
	glossaryEntry(
		42,
		'Jean-François Champollion',
		'scholar',
		'Francuski egiptolog, który odczytał hieroglify egipskie na podstawie kamienia z Rosetty.',
		[],
		'Jean-François Champollion',
		{ sortName: 'Champollion, Jean-François' }
	),
	glossaryEntry(
		43,
		'Lorenzo Medici',
		'patron',
		'Florencki władca i mecenas sztuki, opiekun Botticellego i młodego Michała Anioła.',
		[],
		'Lorenzo Medici',
		{ sortName: 'Medici, Lorenzo' }
	),
	glossaryEntry(
		44,
		'Herkules',
		'myth',
		'Heros mitologii greckiej i rzymskiej, syn Zeusa, znany z dwunastu prac.',
		[],
		'Herakles'
	),
	glossaryEntry(
		45,
		'Święty Sebastian',
		'sacred',
		'Rzymski żołnierz i męczennik, przedstawiany jako młodzieniec przeszyty strzałami.',
		[],
		'Święty Sebastian'
	),
	glossaryEntry(
		46,
		'Zeus',
		'myth',
		'Najwyższy bóg w mitologii greckiej, władca nieba i piorunów.',
		[],
		'Zeus'
	),
	glossaryEntry(
		47,
		'Bernard z Clairvaux',
		'sacred',
		'Francuski mnich cysterski, opat w Clairvaux i doktor Kościoła.',
		[],
		'Bernard z Clairvaux'
	),
	glossaryEntry(
		48,
		'Kazimierz Michałowski',
		'scholar',
		'Polski archeolog i egiptolog, twórca polskiej szkoły archeologii śródziemnomorskiej.',
		[],
		'Kazimierz Michałowski',
		{ sortName: 'Michałowski, Kazimierz' }
	),
	glossaryEntry(
		49,
		'Karol Wielki',
		'ruler',
		'Król Franków i cesarz, patron odrodzenia karolińskiego.',
		[],
		'Karol Wielki'
	),
	glossaryEntry(
		50,
		'Kampanila',
		null,
		'Wolno stojąca wieża dzwonnicza przy kościele, typowa dla architektury włoskiej.',
		['kampanili'],
		'Kampanila'
	),
	glossaryEntry(
		51,
		'Simonetta Vespucci',
		null,
		'Florencka szlachcianka uważana za wzór piękna wczesnego renesansu.',
		[],
		'Simonetta Vespucci',
		{ kind: 'figure', sortName: 'Vespucci, Simonetta' }
	)
];

const ARTICLE = (pageid, title, extract, keywords, item = null) => ({
	pageid,
	title,
	extract,
	keywords,
	fullurl: `https://pl.wikipedia.org/wiki/${encodeURIComponent(title.replaceAll(' ', '_'))}`,
	pageprops: item ? { wikibase_item: item } : {}
});

export const WIKIPEDIA_PAGES = [
	ARTICLE(
		101,
		'Nawa',
		'Podłużna część wnętrza kościoła, ograniczona rzędami filarów lub kolumn albo ścianami. Kościół może mieć jedną nawę albo kilka: wyższą nawę główną i niższe nawy boczne, jak w bazylice.',
		['nawa']
	),
	ARTICLE(
		102,
		'Transept',
		'Nawa poprzeczna, która przecina nawę główną i tworzy plan krzyża łacińskiego.',
		['nawa', 'transept']
	),
	ARTICLE(
		103,
		'Bazylika (architektura)',
		'Budowla z wyższą nawą główną oświetloną oknami ponad nawami bocznymi.',
		['nawa', 'bazylika']
	),
	ARTICLE(
		104,
		'Kościół halowy',
		'Kościół, w którym wszystkie nawy mają tę samą lub podobną wysokość.',
		['nawa', 'halowy']
	),
	ARTICLE(
		105,
		'Łuk (architektura)',
		'Element konstrukcyjny przekrywający otwór w murze, zbudowany z klinowych elementów.',
		['łuk']
	),
	ARTICLE(
		106,
		'Dawid (Michał Anioł)',
		'Marmurowa rzeźba Michała Anioła z lat 1501–1504, przedstawiająca biblijnego Dawida.',
		['dawid'],
		'Q1001'
	),
	ARTICLE(
		107,
		'Dawid (król Izraela)',
		'Drugi król zjednoczonego Izraela, według Biblii pokonał Goliata.',
		['dawid'],
		'Q1002'
	),
	ARTICLE(
		108,
		'Sfumato',
		'Technika malarska polegająca na miękkim, zamglonym przechodzeniu jednych barw w drugie.',
		['sfumato']
	),
	ARTICLE(
		109,
		'Potop szwedzki',
		'Najazd Szwecji na Rzeczpospolitą w latach 1655–1660, w czasie II wojny północnej.',
		['potop'],
		'Q1009'
	),
	ARTICLE(
		110,
		'Potop (powieść)',
		'Powieść historyczna Henryka Sienkiewicza z lat 1884–1886, druga część Trylogii.',
		['potop'],
		'Q1010'
	)
];

export const WIKIDATA_HUMANS = ['Q1002'];

const WIKIDATA_TIME = (time, precision = 9) => [
	{ rank: 'normal', mainsnak: { datavalue: { value: { time, precision } } } }
];

export const WIKIDATA_DATES = {
	Q1009: {
		P580: WIKIDATA_TIME('+1655-07-00T00:00:00Z'),
		P582: WIKIDATA_TIME('+1660-05-03T00:00:00Z', 11)
	},
	Q1010: {
		P577: WIKIDATA_TIME('+1886-00-00T00:00:00Z'),
		P585: WIKIDATA_TIME('+1886-00-00T00:00:00Z')
	}
};

const WIKTIONARY_CASES = [
	'Mianownik',
	'Dopełniacz',
	'Celownik',
	'Biernik',
	'Narzędnik',
	'Miejscownik',
	'Wołacz'
];

function wiktionaryNoun(title, gender, singular, plural) {
	const rows = WIKTIONARY_CASES.flatMap((name, index) => [
		`|${name} lp = ${singular[index]}`,
		`|${name} lm = ${plural[index]}`
	]);
	return [
		`== ${title} ({{język polski}}) ==`,
		`''rzeczownik, rodzaj ${gender}''`,
		'{{odmiana}}',
		': (1.1) {{odmiana-rzeczownik-polski',
		...rows,
		'}}'
	].join('\n');
}

export const WIKTIONARY_PAGES = {
	nawa: wiktionaryNoun(
		'nawa',
		'żeński',
		['nawa', 'nawy', 'nawie', 'nawę', 'nawą', 'nawie', 'nawo'],
		['nawy', 'naw', 'nawom', 'nawy', 'nawami', 'nawach', 'nawy']
	),
	sklepienie: wiktionaryNoun(
		'sklepienie',
		'nijaki',
		[
			'sklepienie',
			'sklepienia',
			'sklepieniu',
			'sklepienie',
			'sklepieniem',
			'sklepieniu',
			'sklepienie'
		],
		[
			'sklepienia',
			'sklepień',
			'sklepieniom',
			'sklepienia',
			'sklepieniami',
			'sklepieniach',
			'sklepienia'
		]
	),
	krzyżowy:
		"== krzyżowy ({{język polski}}) ==\n''przymiotnik''\n{{odmiana}}\n: (1.1) {{odmiana-przymiotnik-polski}}"
};

const ADJECTIVE_ROWS = [
	[
		'mianownik',
		'<td colspan="2">krzyżowy</td><td>krzyżowa</td><td>krzyżowe</td><td>krzyżowi</td><td>krzyżowe</td>'
	],
	[
		'dopełniacz',
		'<td colspan="2">krzyżowego</td><td>krzyżowej</td><td>krzyżowego</td><td colspan="2">krzyżowych</td>'
	],
	[
		'celownik',
		'<td colspan="2">krzyżowemu</td><td>krzyżowej</td><td>krzyżowemu</td><td colspan="2">krzyżowym</td>'
	],
	[
		'biernik',
		'<td>krzyżowego</td><td>krzyżowy</td><td>krzyżową</td><td>krzyżowe</td><td>krzyżowych</td><td>krzyżowe</td>'
	],
	[
		'narzędnik',
		'<td colspan="2">krzyżowym</td><td>krzyżową</td><td>krzyżowym</td><td colspan="2">krzyżowymi</td>'
	],
	[
		'miejscownik',
		'<td colspan="2">krzyżowym</td><td>krzyżowej</td><td>krzyżowym</td><td colspan="2">krzyżowych</td>'
	],
	[
		'wołacz',
		'<td colspan="2">krzyżowy</td><td>krzyżowa</td><td>krzyżowe</td><td>krzyżowi</td><td>krzyżowe</td>'
	]
];

export const WIKTIONARY_TABLES = {
	krzyżowy: `<table class="wikitable odmiana adj"><tr><th rowspan="2">[[przypadek]]</th><th colspan="4">liczba pojedyncza</th><th colspan="2">liczba mnoga</th></tr><tr><td class="forma">mos/mzw</td><td class="forma">mrz</td><td class="forma">ż</td><td class="forma">n</td><td class="forma">mos</td><td class="forma">nmos</td></tr>${ADJECTIVE_ROWS.map(([label, cells]) => `<tr><td class="forma">[[${label}]]</td>${cells}</tr>`).join('')}</table>`
};

export const OWN_FIELDS = [
	{
		id: '00000000-0000-4000-8000-000000000401',
		name: 'Wykład',
		description: null,
		kind: 'list',
		multiple: false,
		closed: false,
		type_codes: []
	},
	{
		id: '00000000-0000-4000-8000-000000000402',
		name: 'Motywy',
		description: 'Co przedstawia dzieło',
		kind: 'list',
		multiple: true,
		closed: false,
		type_codes: ['painting', 'sculpture']
	},
	{
		id: '00000000-0000-4000-8000-000000000403',
		name: 'Źródło',
		description: 'Podręcznik i strona',
		kind: 'text',
		multiple: false,
		closed: false,
		type_codes: []
	},
	{
		id: '00000000-0000-4000-8000-000000000404',
		name: 'Do ponownego obejrzenia',
		description: null,
		kind: 'flag',
		multiple: false,
		closed: false,
		type_codes: []
	}
];

export const OWN_VALUE_USAGE = [
	['00000000-0000-4000-8000-000000000401', 'Sztuka renesansu', 3],
	['00000000-0000-4000-8000-000000000401', 'Barok – ćwiczenia', 2],
	['00000000-0000-4000-8000-000000000402', 'portret', 2],
	['00000000-0000-4000-8000-000000000402', 'pejzaż', 1],
	['00000000-0000-4000-8000-000000000402', 'Aniol', 1],
	['00000000-0000-4000-8000-000000000402', 'Anioł', 2]
].map(([field, name, count], index) => ({
	id: `00000000-0000-4000-8000-0000000005${String(index).padStart(2, '0')}`,
	category_code: field,
	name,
	artwork_count: count
}));

export const OWN_FIELD_USAGE = [
	{ field_id: '00000000-0000-4000-8000-000000000401', artwork_count: 5 },
	{ field_id: '00000000-0000-4000-8000-000000000402', artwork_count: 4 },
	{ field_id: '00000000-0000-4000-8000-000000000403', artwork_count: 2 },
	{ field_id: '00000000-0000-4000-8000-000000000404', artwork_count: 3 }
];

function pin(artworkNumber, number, x, y, glossaryNumber, text, viewWidth = null, cropPath = null) {
	const row = ARTWORKS.find((artwork) => artwork.record_number === artworkNumber);
	return {
		id: `00000000-0000-4000-a000-${String(number).padStart(12, '0')}`,
		image_id: row.artwork_images.find((image) => image.position === 0).id,
		x,
		y,
		glossary_entry_id: glossaryNumber
			? `00000000-0000-4000-9000-${String(glossaryNumber).padStart(12, '0')}`
			: null,
		text,
		view_width: viewWidth,
		crop_path: cropPath,
		symbol_id: null,
		symbol_meaning_id: null,
		created_at: '2026-10-22T10:00:00Z'
	};
}

function symbolContext(position, target) {
	const empty = {
		value_id: null,
		era_code: null,
		artwork_id: null,
		glossary_entry_id: null,
		text: null,
		category_values: null,
		artworks: null,
		glossary_entries: null
	};
	if (target.value) {
		const [category, name] = target.value;
		return {
			...empty,
			position,
			value_id: valueId(category, name),
			category_values: { category_code: category, name }
		};
	}
	if (target.era) return { ...empty, position, era_code: target.era };
	if (target.artwork) {
		const row = ARTWORKS.find((candidate) => candidate.record_number === target.artwork);
		return {
			...empty,
			position,
			artwork_id: row.id,
			artworks: { record_number: row.record_number, title: row.title }
		};
	}
	if (target.person) {
		const entry = GLOSSARY_ENTRIES.find((candidate) => candidate.name === target.person);
		return {
			...empty,
			position,
			glossary_entry_id: entry.id,
			glossary_entries: { name: entry.name }
		};
	}
	return { ...empty, position, text: target.text };
}

function symbol(number, name, createdAt, meanings, description = null) {
	return {
		id: symbolId(number),
		name,
		description,
		created_at: createdAt,
		symbol_meanings: meanings.map(([text, contexts], position) => ({
			id: meaningId(number, position),
			position,
			text,
			symbol_meaning_contexts: contexts.map((target, index) => symbolContext(index, target))
		}))
	};
}

export const SYMBOLS = [
	symbol(
		1,
		'Czaszka',
		'2026-11-02T10:00:00Z',
		[
			['przemijanie, śmierć', []],
			['pokuta i życie pustelnicze', [{ text: 'św. Hieronim' }, { era: 'early_modern' }]]
		],
		'Ludzka czaszka, najczęstszy rekwizyt martwych natur vanitas i portretów świętych pokutników.'
	),
	symbol(2, 'Lilia', '2026-11-05T10:00:00Z', [
		['czystość, niewinność', [{ text: 'Zwiastowanie' }]],
		['monarchia francuska', [{ text: 'heraldyka' }, { value: ['author', 'Maurice de Sully'] }]]
	]),
	symbol(3, 'Perła', '2026-11-08T10:00:00Z', [
		['próżność i bogactwo', [{ value: ['author', 'Johannes Vermeer'] }]],
		['czystość', []],
		['wiedza ukryta jak perła w muszli', [{ artwork: 9 }]]
	]),
	symbol(4, 'Gwiazda', '2026-11-10T10:00:00Z', [['przewodnictwo, nadzieja', []]]),
	symbol(5, 'Złoto', '2026-11-11T10:00:00Z', [
		['sacrum, światło boskie', [{ era: 'middle_ages' }]],
		['bogactwo i luksus', [{ era: 'modern' }]]
	])
];

function symbolPin(artworkNumber, number, x, y, symbolNumber, meaningPosition) {
	return {
		...pin(
			artworkNumber,
			number,
			x,
			y,
			null,
			null,
			0.16,
			`${USER.id}/pin-${number}-crop-0a1b2c3d.jpg`
		),
		symbol_id: symbolId(symbolNumber),
		symbol_meaning_id: meaningPosition === null ? null : meaningId(symbolNumber, meaningPosition),
		created_at: `2026-11-${String(number - 10).padStart(2, '0')}T10:00:00Z`
	};
}

export const SYMBOL_PINS = [
	symbolPin(1, 20, 0.5, 0.3, 1, 0),
	symbolPin(9, 21, 0.4, 0.6, 1, 0),
	symbolPin(3, 22, 0.55, 0.45, 1, 1),
	symbolPin(9, 23, 0.7, 0.4, 2, 0),
	symbolPin(6, 24, 0.5, 0.5, 2, 1),
	symbolPin(3, 25, 0.48, 0.62, 3, 0),
	symbolPin(1, 26, 0.3, 0.7, 3, null),
	symbolPin(7, 27, 0.5, 0.4, 5, 1),
	symbolPin(6, 28, 0.35, 0.25, 5, 0)
];

export const ARTWORK_PINS = [
	pin(6, 1, 0.62, 0.34, 2, 'Półkolista część chóru, widoczna od wschodu.'),
	pin(6, 2, 0.3, 0.55, null, 'Rozeta, której szkło pochodzi z XIII wieku.'),
	pin(6, 3, 0.48, 0.2, 5, null),
	pin(2, 4, 0.62, 0.38, null, 'Księżyc w nowiu otoczony poświatą.', 0.12),
	...[1, 3, 4, 5, 7, 8, 9, 6].map((artworkNumber, index) =>
		pin(
			artworkNumber,
			5 + index,
			0.3 + index * 0.05,
			0.4,
			2,
			index % 2 === 0 ? 'Zamknięcie chóru od wschodu.' : null,
			0.2,
			index === 2 ? null : `${USER.id}/pin-${5 + index}-crop-0a1b2c3d.jpg`
		)
	),
	...SYMBOL_PINS
];

export const EXHIBITS = [
	{
		exhibit: 'collection',
		room: 'main_hall',
		hidden: false,
		value: 191,
		thresholds: [1, 10, 50, 100, 250, 500, 1000, 2500, 5000]
	},
	{
		exhibit: 'vasari_lives',
		room: 'main_hall',
		hidden: false,
		value: 2,
		thresholds: [1, 3, 5, 10, 20]
	},
	{
		exhibit: 'boncompagni_academy',
		room: 'main_hall',
		hidden: false,
		value: 4,
		thresholds: [2, 3, 4, 5, 6, 7]
	},
	{
		exhibit: 'vault_cobweb',
		room: 'main_hall',
		hidden: false,
		value: 12,
		thresholds: [1, 5, 10, 25, 50, 100, 250]
	},
	{ exhibit: 'van_eyck_easel', room: 'main_hall', hidden: true, value: 0, thresholds: [1] },
	{
		exhibit: 'own_eye',
		room: 'main_hall',
		hidden: false,
		value: 0,
		thresholds: [1, 5, 25, 50, 100]
	},
	{ exhibit: 'pinacotheca', room: 'main_hall', hidden: true, value: 10, thresholds: [10] },
	{ exhibit: 'eras', room: 'era_enfilade', hidden: false, value: 5, thresholds: [2, 3, 4, 5, 6] },
	{
		exhibit: 'prehistory',
		room: 'era_enfilade',
		hidden: false,
		value: 0,
		thresholds: [1, 10, 25, 50, 100, 250]
	},
	{
		exhibit: 'antiquity',
		room: 'era_enfilade',
		hidden: false,
		value: 3,
		thresholds: [1, 10, 25, 50, 100, 250]
	},
	{
		exhibit: 'middle_ages',
		room: 'era_enfilade',
		hidden: false,
		value: 12,
		thresholds: [1, 10, 25, 50, 100, 250]
	},
	{
		exhibit: 'early_modern',
		room: 'era_enfilade',
		hidden: false,
		value: 61,
		thresholds: [1, 10, 25, 50, 100, 250]
	},
	{
		exhibit: 'modern',
		room: 'era_enfilade',
		hidden: false,
		value: 104,
		thresholds: [1, 10, 25, 50, 100, 250]
	},
	{
		exhibit: 'contemporary',
		room: 'era_enfilade',
		hidden: false,
		value: 11,
		thresholds: [1, 10, 25, 50, 100, 250]
	},
	{
		exhibit: 'memory',
		room: 'reading_room',
		hidden: false,
		value: 55,
		thresholds: [1, 25, 100, 250, 500, 1000, 2500]
	},
	{
		exhibit: 'bullseye',
		room: 'reading_room',
		hidden: false,
		value: 7,
		thresholds: [1, 5, 25, 50, 100, 250]
	},
	{
		exhibit: 'regular',
		room: 'reading_room',
		hidden: false,
		value: 14,
		thresholds: [3, 7, 14, 30, 60, 100, 200, 365]
	},
	{ exhibit: 'back_from_storage', room: 'reading_room', hidden: true, value: 0, thresholds: [1] },
	{ exhibit: 'night_watch', room: 'reading_room', hidden: true, value: 0, thresholds: [1] },
	{ exhibit: 'marathon', room: 'reading_room', hidden: true, value: 0, thresholds: [1000] },
	{ exhibit: 'amateur_magnifier', room: 'reading_room', hidden: true, value: 0, thresholds: [1] },
	{
		exhibit: 'glossary',
		room: 'scriptorium',
		hidden: false,
		value: 147,
		thresholds: [1, 10, 25, 50, 100, 250, 500]
	},
	{
		exhibit: 'laurel_skull',
		room: 'scriptorium',
		hidden: false,
		value: 6,
		thresholds: [1, 5, 10, 25, 50, 100]
	},
	{
		exhibit: 'timeline',
		room: 'scriptorium',
		hidden: false,
		value: 12,
		thresholds: [1, 10, 50, 100, 250]
	},
	{
		exhibit: 'hortus_cliffortianus',
		room: 'scriptorium',
		hidden: false,
		value: 31,
		thresholds: [1, 10, 25, 50, 100, 500]
	},
	{ exhibit: 'figure_alphabet', room: 'scriptorium', hidden: true, value: 23, thresholds: [23] },
	{ exhibit: 'pelican_serpent', room: 'scriptorium', hidden: true, value: 0, thresholds: [1] },
	{
		exhibit: 'chronicle',
		room: 'map_room',
		hidden: false,
		value: 2,
		thresholds: [1, 5, 10, 25, 50, 100]
	},
	{
		exhibit: 'grand_tour',
		room: 'map_room',
		hidden: false,
		value: 2,
		thresholds: [1, 2, 3, 5, 10, 20]
	},
	{
		exhibit: 'seen_live',
		room: 'map_room',
		hidden: false,
		value: 6,
		thresholds: [1, 10, 50, 100, 250, 500]
	},
	{ exhibit: 'trevi_fountain', room: 'map_room', hidden: true, value: 2, thresholds: [2] },
	{ exhibit: 'seven_league_boots', room: 'map_room', hidden: true, value: 1, thresholds: [3] },
	{ exhibit: 'pilgrim_shell', room: 'map_room', hidden: true, value: 0, thresholds: [1] },
	{
		exhibit: 'crystal_palace',
		room: 'pavilion',
		hidden: false,
		value: 3,
		thresholds: [1, 3, 5, 10, 25]
	},
	{ exhibit: 'lenoir_chapel', room: 'pavilion', hidden: true, value: 6, thresholds: [6] },
	{ exhibit: 'kircher_ark', room: 'pavilion', hidden: true, value: 0, thresholds: [1] },
	{ exhibit: 'mouth_of_truth', room: 'crypt', hidden: true, value: 0, thresholds: [1] },
	{ exhibit: 'candle_moths', room: 'crypt', hidden: true, value: 1, thresholds: [1] },
	{ exhibit: 'giotto_fly', room: 'crypt', hidden: true, value: 0, thresholds: [1] },
	{ exhibit: 'covenant_tablets', room: 'crypt', hidden: true, value: 0, thresholds: [1] }
];

export const EXHIBIT_TEXTS = JSON.parse(
	readFileSync(new URL('./exhibit-texts.json', import.meta.url), 'utf8')
);

export const EXHIBIT_TIERS = EXHIBITS.flatMap(({ exhibit, value, thresholds }) =>
	thresholds
		.filter((threshold) => value >= threshold)
		.map((_, index) => ({
			exhibit,
			tier: index + 1,
			tiers: thresholds.length,
			unlocked_at: `2026-10-${String(12 + index).padStart(2, '0')}T10:00:00Z`,
			seen_at:
				(exhibit === 'glossary' && index === 4) || (exhibit === 'collection' && index === 1)
					? null
					: '2026-10-29T10:00:00Z'
		}))
);

function learnerFlag(number, target, reason, comment, question, createdAt) {
	return {
		id: `00000000-0000-4000-c000-${String(number).padStart(12, '0')}`,
		reason,
		comment,
		question,
		artwork_id: target.artwork ? artworkId(target.artwork) : null,
		term_id: target.term
			? `00000000-0000-4000-9000-${String(target.term).padStart(12, '0')}`
			: null,
		symbol_id: target.symbol ? symbolId(target.symbol) : null,
		artwork_images: target.image ? { position: target.image - 1 } : null,
		symbols: target.symbol ? { name: SYMBOLS[target.symbol - 1].name } : null,
		created_at: createdAt
	};
}

export const LEARNER_FLAGS = [
	learnerFlag(
		1,
		{ artwork: 1, image: 1 },
		'image',
		'Za ciemne, nie widać tła',
		{ mode: 'quiz_author', text: 'Kto jest autorem tego dzieła?', answer: 'Leonardo da Vinci' },
		'2026-11-16T10:00:00Z'
	),
	learnerFlag(
		2,
		{ term: 2 },
		'hidden',
		null,
		{ mode: 'note_gap', text: 'Jakiego pojęcia brakuje w Twojej notatce?', note: 6 },
		'2026-11-15T10:00:00Z'
	),
	learnerFlag(3, { symbol: 1 }, 'meaning', null, null, '2026-11-14T10:00:00Z'),
	learnerFlag(4, { artwork: 6 }, 'other', 'Sprawdzić daty budowy', null, '2026-11-13T10:00:00Z')
];
