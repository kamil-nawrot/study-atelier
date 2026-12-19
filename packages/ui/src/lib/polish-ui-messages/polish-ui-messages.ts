import type { UiMessages } from '../types/ui-messages';

export const polishUiMessages: UiMessages = {
	alert: {
		danger: 'Błąd',
		warning: 'Uwaga',
		success: 'Gotowe'
	},
	showPassword: 'Pokaż',
	hidePassword: 'Ukryj',
	removeTag: 'Usuń tag',
	unknownAuthor: 'Autor nieznany',
	noImage: 'Brak obrazu',
	imageFailed: 'Nie udało się wczytać obrazu',
	loading: 'Wczytywanie',
	clearSearch: 'Wyczyść wyszukiwanie',
	closeDialog: 'Zamknij',
	notesEditor: {
		toolbar: 'Formatowanie',
		bold: 'Pogrubienie',
		italic: 'Kursywa',
		heading: 'Nagłówek',
		bulletedList: 'Lista punktowana',
		numberedList: 'Lista numerowana',
		linkValue: 'Dodaj odnośnik do autora, epoki, miejsca…',
		linkArtwork: 'Dodaj odnośnik do dzieła',
		linkSuggestions: 'Podpowiedzi odnośników',
		noValueFound: 'Nie masz jeszcze takiej wartości w Kartotece.',
		noArtworkFound: 'Nie masz w kolekcji dzieła o takim numerze ani tytule.'
	},
	valueField: {
		existing: 'Już używane',
		starter: 'Z listy startowej',
		similar: (name: string): string => `Masz już „${name}”`,
		useSimilar: 'Użyj tej wartości',
		add: (name: string): string => `+ Dodaj „${name}”`,
		addAnyway: (name: string): string => `+ Dodaj „${name}” mimo to`,
		remove: (name: string): string => `Usuń ${name}`,
		newValue: 'nowa wartość'
	},
	searchSelect: {
		empty: 'Brak pasujących wartości',
		clear: (label: string): string => `Wyczyść: ${label}`
	}
};
