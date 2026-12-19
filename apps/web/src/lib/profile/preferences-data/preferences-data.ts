import { failureMessage } from '#lib/auth/expired-session-data/expired-session-data.ts';
import { supabase } from '#lib/shared/data/supabase/supabase.ts';
import type { Database } from '@study-atelier/database/database.types.ts';
import { profileErrorMessage } from '#lib/profile/errors/errors.ts';
import {
	defaultPreferences,
	QUIZ_KINDS,
	hasArtworkQuiz,
	REVIEW_FORMS
} from '#lib/profile/preferences/preferences.ts';
import type { Preferences } from '#lib/profile/types/preferences.ts';
import type { PreferencesPart } from '#lib/profile/types/preferences-part.ts';
import type { QuizMode } from '#lib/review/types/quiz-mode.ts';
import type { ReviewForm } from '#lib/review/types/review-form.ts';

type PreferencesSaveResult = { preferences: Preferences; error?: undefined } | { error: string };

export const PREFERENCES_DEPENDENCY = 'preferences:own';

type Row = Pick<
	Database['public']['Tables']['profiles']['Row'],
	| 'review_session_size'
	| 'review_new_per_day'
	| 'review_form'
	| 'review_quiz_kinds'
	| 'review_free'
	| 'review_glossary_on'
	| 'review_glossary_questions'
	| 'review_symbols_on'
	| 'review_symbol_questions'
	| 'review_events_on'
	| 'review_event_questions'
	| 'review_notes_on'
	| 'review_note_questions'
	| 'review_pairs_on'
	| 'review_pair_questions'
	| 'review_relations_on'
	| 'review_relation_questions'
	| 'review_year_questions'
	| 'review_order_questions'
	| 'view_show_pins'
	| 'view_loupe_on'
	| 'fetch_image'
	| 'fetch_definition'
	| 'fetch_forms'
	| 'fetch_event'
>;

export const PREFERENCES_COLUMNS =
	'review_session_size, review_new_per_day, review_form, review_quiz_kinds, review_free, review_glossary_on, review_glossary_questions, review_symbols_on, review_symbol_questions, review_events_on, review_event_questions, review_notes_on, review_note_questions, review_pairs_on, review_pair_questions, review_relations_on, review_relation_questions, review_year_questions, review_order_questions, view_show_pins, view_loupe_on, fetch_image, fetch_definition, fetch_forms, fetch_event';

export function preferencesOf(row: Row | null): Preferences {
	if (!row) return defaultPreferences;
	const kinds = QUIZ_KINDS.filter((kind) => row.review_quiz_kinds.includes(kind));
	return {
		reviewSessionSize: row.review_session_size,
		reviewNewPerDay: row.review_new_per_day,
		reviewForm: REVIEW_FORMS.includes(row.review_form as ReviewForm)
			? (row.review_form as ReviewForm)
			: defaultPreferences.reviewForm,
		reviewQuizKinds: hasArtworkQuiz(kinds)
			? (kinds as QuizMode[])
			: [...defaultPreferences.reviewQuizKinds],
		reviewFree: row.review_free,
		reviewGlossaryOn: row.review_glossary_on,
		reviewGlossaryQuestions: row.review_glossary_questions,
		reviewSymbolsOn: row.review_symbols_on,
		reviewSymbolQuestions: row.review_symbol_questions,
		reviewEventsOn: row.review_events_on,
		reviewEventQuestions: row.review_event_questions,
		reviewNotesOn: row.review_notes_on,
		reviewNoteQuestions: row.review_note_questions,
		reviewPairsOn: row.review_pairs_on,
		reviewPairQuestions: row.review_pair_questions,
		reviewRelationsOn: row.review_relations_on,
		reviewRelationQuestions: row.review_relation_questions,
		reviewYearQuestions: row.review_year_questions,
		reviewOrderQuestions: row.review_order_questions,
		viewShowPins: row.view_show_pins,
		viewLoupeOn: row.view_loupe_on,
		fetchImage: row.fetch_image,
		fetchDefinition: row.fetch_definition,
		fetchForms: row.fetch_forms,
		fetchEvent: row.fetch_event
	};
}

function columnsOf(part: PreferencesPart, preferences: Preferences): Partial<Row> {
	if (part === 'sources') {
		return {
			fetch_image: preferences.fetchImage,
			fetch_definition: preferences.fetchDefinition,
			fetch_forms: preferences.fetchForms,
			fetch_event: preferences.fetchEvent
		};
	}
	if (part === 'view') {
		return { view_show_pins: preferences.viewShowPins, view_loupe_on: preferences.viewLoupeOn };
	}
	return {
		review_session_size: preferences.reviewSessionSize,
		review_new_per_day: preferences.reviewNewPerDay,
		review_form: preferences.reviewForm,
		review_quiz_kinds: preferences.reviewQuizKinds,
		review_free: preferences.reviewFree,
		review_glossary_on: preferences.reviewGlossaryOn,
		review_glossary_questions: preferences.reviewGlossaryQuestions,
		review_symbols_on: preferences.reviewSymbolsOn,
		review_symbol_questions: preferences.reviewSymbolQuestions,
		review_events_on: preferences.reviewEventsOn,
		review_event_questions: preferences.reviewEventQuestions,
		review_notes_on: preferences.reviewNotesOn,
		review_note_questions: preferences.reviewNoteQuestions,
		review_pairs_on: preferences.reviewPairsOn,
		review_pair_questions: preferences.reviewPairQuestions,
		review_relations_on: preferences.reviewRelationsOn,
		review_relation_questions: preferences.reviewRelationQuestions,
		review_year_questions: preferences.reviewYearQuestions,
		review_order_questions: preferences.reviewOrderQuestions
	};
}

export async function savePreferences(
	part: PreferencesPart,
	draft: Preferences
): Promise<PreferencesSaveResult> {
	const { data, error } = await supabase
		.from('profiles')
		.upsert(columnsOf(part, draft))
		.select(PREFERENCES_COLUMNS)
		.single();
	if (error) return { error: await failureMessage(error, profileErrorMessage) };
	return { preferences: preferencesOf(data) };
}
