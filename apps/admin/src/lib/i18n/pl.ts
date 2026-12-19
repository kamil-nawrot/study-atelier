import { polishUiMessages } from '@study-atelier/ui/polish-ui-messages';

const appName = 'Study Atelier';
const panelName = 'Panel administracyjny';

export const pl = {
	app: {
		name: appName,
		panelName,
		pageTitle: (title: string): string => `${title} · ${panelName}`
	},
	ui: polishUiMessages,
	common: {
		email: 'E-mail',
		password: 'Hasło',
		network:
			'Nie udało się połączyć z serwerem. Sprawdź swoje połączenie z internetem i spróbuj jeszcze raz.',
		unexpectedError: 'Coś poszło nie tak. Spróbuj jeszcze raz za chwilę.'
	},
	validation: {
		emailRequired: 'Wpisz adres e-mail.',
		emailInvalid: 'To nie wygląda na pełny adres e-mail.',
		passwordRequired: 'Wpisz hasło.'
	},
	authErrors: {
		invalidCredentials: 'E-mail albo hasło się nie zgadzają.',
		emailNotConfirmed: 'Ten adres nie jest jeszcze potwierdzony.',
		rateLimited: 'Sporo prób w krótkim czasie. Odczekaj chwilę i spróbuj jeszcze raz.',
		captchaFailed: 'Nie udało się potwierdzić, że to człowiek, a nie automat. Spróbuj jeszcze raz.'
	},
	signIn: {
		title: panelName,
		lead: 'Zaloguj się kontem administratora.',
		submit: 'Zaloguj się',
		submitting: 'Logowanie…',
		errorTitle: 'Nie udało się zalogować'
	},
	refusal: {
		title: 'Brak dostępu',
		body: (email: string): string =>
			`Konto ${email} nie ma uprawnień administratora. Wyloguj się i zaloguj kontem administratora.`,
		checkFailedTitle: 'Nie udało się sprawdzić uprawnień'
	},
	menu: {
		label: 'Administracja',
		bar: 'Sekcje panelu',
		exhibits: 'Eksponaty',
		feedback: 'Zgłoszenia',
		announcements: 'Komunikaty',
		signOut: 'Wyloguj się',
		signingOut: 'Wylogowywanie…'
	},
	exhibits: {
		placeholder: 'Tu pojawią się teksty eksponatów Ekspozycji.'
	},
	feedback: {
		placeholder: 'Tu pojawią się zgłoszenia od uczących się.'
	},
	announcements: {
		placeholder: 'Tu pojawią się komunikaty dla uczących się.'
	}
};
