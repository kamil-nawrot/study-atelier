const appName = 'Study Atelier';

export const pl = {
	app: {
		name: appName,
		pageTitle: (title: string): string => `${title} · ${appName}`
	},
	ui: {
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
	},
	common: {
		email: 'E-mail',
		password: 'Hasło',
		stopFetch: 'Przerwij',
		name: 'Nazwa',
		notes: 'Notatki',
		add: 'Dodaj',
		edit: 'Edytuj',
		save: 'Zapisz',
		saving: 'Zapisywanie…',
		delete: 'Usuń',
		deleting: 'Usuwanie…',
		moreActions: 'Więcej działań',
		replace: 'Zastąp',
		merge: 'Połącz',
		cancel: 'Anuluj',
		back: 'Wróć',
		sending: 'Wysyłanie…',
		backToSignIn: 'Wróć do logowania',
		wikipediaSource: 'Na podstawie: Wikipedia, ',
		discardDescription: 'Masz niezapisane zmiany. Jeśli wyjdziesz, znikną.',
		network:
			'Nie udało się połączyć z serwerem. Sprawdź swoje połączenie z internetem i spróbuj jeszcze raz.',
		unexpectedError: 'Coś poszło nie tak. Spróbuj jeszcze raz za chwilę.'
	},
	validation: {
		emailRequired: 'Wpisz adres e-mail.',
		emailInvalid: 'To nie wygląda na pełny adres e-mail. Przykład: vincent@przyklad.pl.',
		passwordRequired: 'Wpisz hasło.',
		passwordTooShort: (min: number): string =>
			`Twoje hasło musi mieć co najmniej ${min} ${plural(min, { one: 'znak', few: 'znaki', many: 'znaków' })}.`,
		passwordHint: (min: number): string =>
			`Co najmniej ${min} ${plural(min, { one: 'znak', few: 'znaki', many: 'znaków' })}.`
	},
	authErrors: {
		sessionEnded: 'Twoja sesja wygasła. Zaloguj się jeszcze raz.',
		invalidCredentials:
			'E-mail albo hasło się nie zgadzają. Sprawdź oba pola albo ustaw nowe hasło.',
		emailNotConfirmed:
			'Ten adres nie jest jeszcze potwierdzony. Kliknij link z wiadomości wysłanej po rejestracji.',
		weakPassword: 'To hasło łatwo odgadnąć. Wybierz dłuższe, najlepiej z cyframi i znakami.',
		samePassword: 'Nowe hasło musi być inne niż obecne.',
		emailTaken: 'Ten adres jest już przypisany do innego konta.',
		rateLimited: 'Sporo prób w krótkim czasie. Odczekaj chwilę i spróbuj jeszcze raz.',
		emailRateLimited:
			'Kilka wiadomości jest już w drodze. Daj im chwilę, zanim poprosisz o kolejną.',
		captchaFailed: 'Nie udało się potwierdzić, że to Ty, a nie automat. Spróbuj jeszcze raz.'
	},
	artwork: {
		creditLabel: 'Źródło obrazu',
		credit: 'Wikimedia Commons, domena publiczna',
		photoCredit: (photographer: string, license: string): string =>
			`Wikimedia Commons, zdjęcie: ${photographer}, ${license}`,
		licenceCredit: (license: string): string => `Wikimedia Commons, ${license}`,
		albumCredit: 'Z albumu, domena publiczna',
		albumPhotoCredit: (photographer: string, license: string): string =>
			`Z albumu, zdjęcie: ${photographer}, ${license}`,
		albumLicenceCredit: (license: string): string => `Z albumu, ${license}`,
		unknownArtist: 'autor nieznany',
		yearBce: (year: number): string => `${year} p.n.e.`
	},
	signIn: {
		title: 'Zaloguj się',
		lead: 'Witaj ponownie. Twoje atelier czeka.',
		forgotPassword: 'Nie pamiętasz hasła?',
		submit: 'Zaloguj się',
		submitting: 'Logowanie…',
		errorTitle: 'Nie udało się zalogować',
		noAccount: 'Nie masz jeszcze konta?',
		toSignUp: 'Załóż konto'
	},
	signUp: {
		title: 'Załóż konto',
		lead: 'Załóż konto i buduj swoją prywatną kolekcję dzieł sztuki we własnym atelier.',
		submit: 'Załóż konto',
		submitting: 'Zakładanie konta…',
		errorTitle: 'Nie udało się założyć konta',
		accountExists: 'Konto z tym adresem już istnieje. Zaloguj się albo ustaw nowe hasło.',
		forgotPassword: 'Ustaw nowe hasło',
		haveAccount: 'Masz już konto?',
		toSignIn: 'Zaloguj się'
	},
	checkEmail: {
		title: 'Sprawdź skrzynkę',
		lead: 'Jeszcze tylko potwierdzenie adresu i można zaczynać.',
		sentTitle: 'Link wysłany',
		sent: (email: string): string => `Na adres ${email}. Kliknij go, żeby potwierdzić konto.`,
		sentNoEmail: 'Kliknij link z wiadomości, żeby potwierdzić konto.',
		notReceived: 'Nic nie dotarło? Zajrzyj do spamu albo poproś o nowy link.',
		resend: 'Wyślij link ponownie',
		resent: 'Nowy link wysłany.'
	},
	forgotPassword: {
		title: 'Nie pamiętasz hasła?',
		lead: 'Zdarza się. Podaj e-mail konta, na który przyjdzie link do ustawienia nowego hasła.',
		submit: 'Wyślij link',
		sentTitle: 'Sprawdź skrzynkę',
		sent: (email: string): string =>
			`Jeśli konto ${email} istnieje, link do ustawienia nowego hasła został na nie wysłany.`,
		errorTitle: 'Nie udało się wysłać linku'
	},
	updatePassword: {
		title: 'Ustaw nowe hasło',
		lead: 'Wybierz nowe hasło do swojego konta.',
		newPassword: 'Nowe hasło',
		submit: 'Zapisz hasło',
		errorTitle: 'Nie udało się zapisać hasła',
		expiredTitle: 'Link wygasł',
		expired: 'Ten link już nie działa: wygasł albo został użyty. Poproś o nowy.',
		requestNew: 'Wyślij nowy link'
	},
	mcpConsent: {
		title: 'Prośba o dostęp',
		lead: 'Aplikacja chce działać w Twoim imieniu w Study Atelier.',
		request: (client: string): string => `${client} prosi o dostęp do Twojego konta.`,
		account: (email: string): string => `Zalogowano jako ${email}.`,
		returnTo: (host: string): string => `Po decyzji wrócisz do ${host}.`,
		approve: 'Zezwól',
		approving: 'Zezwalanie…',
		deny: 'Odmów',
		denying: 'Odmawianie…',
		signedOut: 'Zaloguj się, aby odpowiedzieć na prośbę o dostęp.',
		missing: 'Ten link nie zawiera prośby o dostęp.',
		errorTitle: 'Coś poszło nie tak',
		loadFailed: 'Nie udało się wczytać prośby o dostęp. Mogła wygasnąć: połącz się jeszcze raz.',
		decideFailed: 'Nie udało się zapisać decyzji. Spróbuj jeszcze raz.'
	},
	publicHeader: {
		label: 'Konto',
		toAtelier: 'Przejdź do atelier'
	},
	landing: {
		pageTitle: 'Study Atelier – atelier do nauki historii sztuki',
		metaDescription:
			'Study Atelier to miejsce, w którym uczysz się historii sztuki, budując własną kolekcję dzieł.',
		accountLabel: 'Konto',
		title: 'Atelier do nauki',
		titleAccent: 'historii sztuki',
		text: 'Study Atelier to miejsce, w którym uczysz się historii sztuki, budując własną kolekcję dzieł. Zapisujesz dzieła, które poznajesz w muzeum, na wykładzie albo w książce, opisujesz je po swojemu i łączysz ze sobą. Z czasem powstaje z tego osobista baza wiedzy, do której zawsze możesz wrócić, a krótkie codzienne powtórki pomagają zapamiętać to, czego się uczysz.',
		signIn: 'Zaloguj się',
		signUp: 'Załóż konto',
		modulesTitle: 'Co znajdziesz w atelier',
		modules: [
			{
				title: 'Atelier',
				text: 'Wszystkie zebrane przez Ciebie dzieła prezentowane w formie estetycznej kolekcji. Możesz je dowolnie filtrować, a także grupować według epok i stylów, dzięki czemu Twoja kolekcja może stać się wygodnym źródłem wiedzy o sztuce.'
			},
			{
				title: 'Kartoteka',
				text: 'Gromadzi wszystkie wartości, których używasz do opisywania dzieł: epoki, style, autorów i miejsca. Pozwala nimi zarządzać i wprowadzać dodatkowe szczegóły, aby łatwo poszerzać swoją wiedzę o dodatkowe konteksty.'
			},
			{
				title: 'Słowniczek',
				text: 'Wszystkie pojęcia i postaci, które warto zapamiętać, możesz dodać do swojego osobistego słownika wraz z definicją. Dzięki temu będziesz w stanie lepiej je zapamiętać, a Twoje notatki o dziełach sztuki wzbogacą się o dodatkowe informacje.'
			},
			{
				title: 'Kalendarium',
				text: 'Jeśli chcesz zrozumieć sztukę w kontekście historycznym, możesz skorzystać z własnego kalendarium i nakładać na interaktywną oś czasu dzieła oraz wydarzenia i okresy historyczne, by badać wpływ dziejów świata na sztukę i odwrotnie.'
			},
			{
				title: 'Kronika',
				text: 'Twoje atelier może też posłużyć jako dziennik Twoich spotkań ze sztuką – możesz skorzystać z kroniki i zapisywać w niej swoje wizyty w muzeach czy galeriach. Dzięki temu Twoja kolekcja zyska dodatkowy, osobisty wymiar.'
			},
			{
				title: 'Powtórki',
				text: 'Jeśli chcesz efektywnie utrwalać swoją wiedzę o sztuce, możesz zmierzyć się z codziennymi wyzwaniami powtórkowymi, w których klasyczne fiszki i różnorodne quizy przeplatają się tak, by każde dzieło wracało do Ciebie wtedy, gdy zaczynasz je zapominać.'
			}
		],
		closingTitle: 'Chcesz zbudować własną kolekcję sztuki?',
		closingText:
			'Otwórz atelier już teraz i daj swojej wiedzy o sztuce miejsce, w którym będzie mogła rosnąć.',
		contact: 'kontakt@studyatelier.art'
	},
	menu: {
		label: 'Menu',
		bar: 'Nawigacja',
		open: 'Otwórz menu',
		close: 'Zamknij menu',
		expand: 'Rozwiń menu',
		collapse: 'Zwiń menu',
		atelier: 'Atelier',
		cardIndex: 'Kartoteka',
		glossary: 'Słowniczek',
		timeline: 'Kalendarium',
		chronicle: 'Kronika',
		exhibitions: 'Wystawy',
		review: 'Powtórki',
		displayCase: 'Ekspozycja',
		reviewWaiting: (count: number): string => `${workCount(count)} na dziś`,
		albums: 'Albumy',
		trash: 'Archiwum',
		settings: 'Ustawienia',
		settingsLink: (name: string, email: string): string =>
			name === email ? `Ustawienia, ${email}` : `Ustawienia, ${name}, ${email}`,
		feedback: 'Zgłoś uwagę',
		lightTheme: 'Jasny motyw',
		darkTheme: 'Ciemny motyw',
		signOut: 'Wyloguj się'
	},
	addSheet: {
		title: 'Dodaj',
		close: 'Zamknij',
		artwork: 'Dzieło',
		term: 'Pojęcie',
		visit: 'Wizyta',
		event: 'Wydarzenie'
	},
	settings: {
		title: 'Ustawienia',
		back: 'Atelier',
		lead: 'Tutaj możesz zmienić swoje dane oraz zarządzać preferencjami dotyczącymi funkcjonowania Twojego atelier.',
		tabsLabel: 'Części ustawień',
		tabs: {
			profile: 'Profil',
			account: 'Konto',
			review: 'Powtórki',
			view: 'Widok dzieła',
			sources: 'Źródła',
			data: 'Dane'
		},
		loadErrorTitle: 'Nie udało się wczytać ustawień',
		profile: {
			addPhoto: 'Dodaj zdjęcie',
			changePhoto: 'Zmień zdjęcie',
			removePhoto: 'Usuń zdjęcie',
			name: 'Imię',
			rankForm: 'Forma stopni',
			rankFormMasculine: 'Kustosz',
			rankFormFeminine: 'Kustoszka',
			careerShown: 'Pokazuj stopień i Ekspozycję',
			careerShownHint:
				'Po wyłączeniu ani postęp, ani eksponaty nie będą widoczne w atelier, ale nadal będą zliczane, więc w każdej chwili możesz je ponownie włączyć.',
			nameTooLong: (max: number): string => `Imię może mieć najwyżej ${max} znaków.`,
			nameSaved: 'Zapisano imię.',
			photoSaved: 'Zapisano zdjęcie.',
			photoRemoved: 'Usunięto zdjęcie.',
			errorTitle: 'Nie udało się zapisać profilu',
			failed: 'Nie udało się zapisać profilu. Spróbuj jeszcze raz.',
			avatarQuotaFull:
				'Brakuje miejsca na zdjęcia, więc awatara nie da się teraz zapisać. Usuń niepotrzebne zdjęcia dzieł. Miejsce zwolni się w ciągu doby.'
		},
		account: {
			emailTitle: 'Zmiana adresu e-mail',
			currentEmail: 'Obecny adres:',
			newEmail: 'Nowy adres e-mail',
			emailSubmit: 'Zmień adres',
			sameEmail: 'To jest Twój obecny adres.',
			emailSentTitle: 'Link wysłany',
			emailSent: 'Wysłałem link na stary i na nowy adres. Kliknij oba, a zmiana wejdzie w życie.',
			emailPending: (email: string): string =>
				`Czeka na potwierdzenie zmiany na ${email}. Kliknij w linki, które zostały wysłane na stary i na nowy adres, aby dokończyć procedurę.`,
			emailChanged: 'Adres e-mail został pomyślnie zmieniony.',
			passwordTitle: 'Zmiana hasła',
			currentPassword: 'Obecne hasło',
			newPassword: 'Nowe hasło',
			signOutOthers: 'Wyloguj mnie na innych urządzeniach',
			submit: 'Zmień hasło',
			submitting: 'Zmienianie…',
			wrongCurrent: 'To nie jest Twoje obecne hasło.',
			sameAsCurrent: 'Nowe hasło musi być inne niż obecne.',
			changed: 'Hasło zostało pomyślnie zmienione.',
			errorTitle: 'Nie udało się zmienić hasła',
			othersFailedTitle: 'Hasło zostało pomyślnie zmienione',
			othersFailed:
				'Nie udało się wylogować Cię na innych urządzeniach. Wyloguj się tam ręcznie albo zmień hasło jeszcze raz.',
			legalTitle: 'Regulamin i Polityka prywatności',
			deleteTitle: 'Usuń konto',
			deleteDescription:
				'Usunięcie konta usuwa na zawsze całe atelier: dzieła, zdjęcia, notatki, Słowniczek, Kalendarium, Kronikę i historię powtórek.',
			deleteOpen: 'Usuń konto…',
			deleteConfirmTitle: 'Usunąć konto na zawsze?',
			deleteConfirmDescription:
				'Konto i całe atelier znikną bezpowrotnie. Jeśli chcesz coś zachować, najpierw pobierz kopię w zakładce Dane.',
			deleteToData: 'Przejdź do zakładki Dane',
			deletePassword: 'Hasło',
			deleteSubmit: 'Usuń konto',
			deleting: 'Usuwanie konta…',
			deleteFailed: 'Nie udało się usunąć konta. Nic nie zostało usunięte, spróbuj jeszcze raz.',
			deleted: 'Konto zostało usunięte razem z całym atelier.'
		},
		preferences: {
			sessionTitle: 'Sesja',
			sessionSize: 'Dzieła w jednej sesji',
			newPerDay: 'Nowe dzieła dziennie',
			form: 'Domyślna forma',
			formHint: 'Zmienisz ją też na starcie powtórki.',
			free: 'Powtórka swobodna',
			freeHint: 'Gdy skończysz powtórki na dziś, pojawi się propozycja kolejnej rundy.',
			quizzesTitle: 'Quizy',
			quizzesHint: 'Wliczają się do podstawowej puli powtórki.',
			kindLabels: {
				quiz_image: 'Dopasowywanie dzieła do tytułu',
				quiz_title: 'Dopasowywanie tytułu do dzieła',
				quiz_author: 'Dopasowywanie autora do dzieła',
				quiz_style: 'Określanie stylu dzieła',
				quiz_pin: 'Dopasowywanie detalu do definicji',
				quiz_typed: 'Wpisywanie tytułu dzieła z pamięci'
			},
			yearQuestions: 'Szacowanie daty powstania dzieła',
			orderQuestions: 'Ustawianie dzieł w kolejności chronologicznej',
			kindsHint: 'Zostaw zaznaczony przynajmniej jeden rodzaj dopasowywania.',
			extraTitle: 'Pytania dodatkowe',
			extraHint: 'Nie wliczają się do podstawowej puli powtórki, zwiększają liczbę pytań w sesji.',
			extraLabels: {
				reviewGlossaryOn: 'Pytania ze Słowniczka',
				reviewSymbolsOn: 'Pytania z atlasu symboli',
				reviewEventsOn: 'Pytania z Kalendarium',
				reviewNotesOn: 'Pytania z notatek',
				reviewPairsOn: 'Pytania z mylonych par',
				reviewRelationsOn: 'Pytania z powiązań'
			},
			extraCount: 'Liczba pytań w sesji',
			viewHint:
				'Ustaw, co powinno być widoczne w widoku dzieła zaraz po otwarciu. Pinezki i lupę możesz też zawsze włączyć, korzystając z przycisków w prawym górnym rogu głównego panelu dzieła.',
			showPins: 'Pokazuj pinezki od razu po otwarciu dzieła',
			loupe: 'Włączaj lupę od razu po otwarciu dzieła',
			sourcesHint:
				'Jeśli zaznaczysz opcję, materiały dotyczące danej wartości będą pobierać się automatycznie po uzupełnieniu potrzebnych do pobrania szczegółów. ' +
				'Po wyłączeniu nadal możesz korzystać z podpowiedzi, używając odpowiedniego przycisku w formularzu.',
			fetchImage: 'Automatycznie szukaj obrazu nowego dzieła w Wikidata i Commons',
			fetchDefinition: 'Automatycznie uzupełniaj definicję hasła ze Słowniczka z Wikipedii',
			fetchForms: 'Automatycznie podpowiadaj odmianę wyrazu z Wikisłownika dla hasła ze Słowniczka',
			fetchEvent: 'Automatycznie uzupełniaj opis i daty wydarzenia z Wikipedii',
			errorTitle: 'Nie udało się zapisać ustawień'
		},
		data: {
			exportTitle: 'Eksport',
			exportDescription:
				'Pobierz całe atelier w jednym pliku ZIP: dzieła z notatkami, własne zdjęcia, pinezki, Słowniczek, Kalendarium, a także Archiwum i historię powtórek.',
			exportHint:
				'Zdjęcia z Wikimedia Commons i z linków pozostaną odnośnikami. Duże atelier lepiej wyeksportować na komputerze.',
			exportButton: 'Pobierz atelier',
			reading: 'Zbieranie dzieł…',
			images: (done: number, total: number): string => `Zdjęcia: ${done} z ${total}`,
			packing: 'Pakowanie pliku…',
			exported: 'Plik z atelier został pomyślnie pobrany.',
			importTitle: 'Import',
			importDescription:
				'Wczytaj plik z eksportu do pustego atelier. Dzieła, a także harmonogram powtórek zostaną takie same jak w kopii.',
			importHint:
				'Import niczego nie łączy ani nie nadpisuje, dlatego działa tylko w pustym atelier.',
			importButton: 'Wybierz plik ZIP',
			importFilled: 'W tym atelier już coś jest, więc nie można wczytać kopii.',
			importReading: 'Odczytywanie pliku…',
			importSaving: 'Zapisywanie atelier…',
			imported: 'Atelier zostało pomyślnie wczytane.',
			importErrorTitle: 'Nie udało się wczytać pliku',
			importNotZip: 'To nie jest plik ZIP.',
			importNoData: 'W tym pliku nie ma atelier.json, więc to nie wygląda na eksport z Atelier.',
			importNotAtelier: 'Ten plik nie pochodzi z eksportu Atelier.',
			importNewer:
				'Ten plik pochodzi z nowszej wersji Atelier. Odśwież aplikację i spróbuj jeszcze raz.',
			importBroken: 'Nie udało się odczytać tego pliku. Jest uszkodzony albo niepełny.',
			importFailed:
				'Nie udało się wczytać atelier. Nic nie zostało zmienione, spróbuj jeszcze raz.',
			importNotEmpty: 'Atelier nie jest już puste, więc nic nie zostało wczytane.',
			importLimit:
				'Ta kopia nie mieści się w limitach jednego atelier, więc nic nie zostało wczytane.',
			importTooMany: (what: string, limit: number): string =>
				`Ta kopia ma więcej ${what}, niż zmieści jedno atelier (${limit}), więc nic nie zostało wczytane.`,
			importTables: {
				artworks: 'dzieł',
				category_values: 'wartości w Kartotece',
				glossary_entries: 'pojęć w Słowniczku',
				symbols: 'symboli w atlasie symboli',
				timeline_events: 'wydarzeń w Kalendarium',
				visits: 'wizyt w Kronice',
				exhibitions: 'wystaw',
				artwork_fields: 'własnych pól',
				artwork_values: 'wartości przypisanych do dzieł',
				visit_artworks: 'dzieł przypisanych do wizyt',
				artwork_field_entries: 'wpisów we własnych polach',
				review_log: 'odpowiedzi w powtórkach',
				feedback: 'zgłoszeń'
			},
			storageTitle: 'Miejsce na zdjęcia',
			storageUsage: (usedMegabytes: string, quotaMegabytes: string): string =>
				`Twoje zdjęcia zajmują ${usedMegabytes} MB z ${quotaMegabytes} MB.`,
			storageUsageStart: 'Twoje zdjęcia zajmują',
			storageUsed: (usedMegabytes: string): string => `${usedMegabytes} MB`,
			storageUsageEnd: (quotaMegabytes: string): string => `z ${quotaMegabytes} MB.`,
			errorTitle: 'Nie udało się wyeksportować atelier',
			failed:
				'Spróbuj jeszcze raz. Jeśli problem się powtarza, spróbuj wykonać eksport na innym urządzeniu.',
			imageFailed:
				'Nie udało się pobrać jednego z Twoich zdjęć, a bez niego kopia byłaby niepełna. Spróbuj jeszcze raz.'
		}
	},
	atelier: {
		title: 'Atelier',
		count: (count: number): string =>
			`${count} ${plural(count, { one: 'dzieło', few: 'dzieła', many: 'dzieł' })}`,
		filteredCount: (shown: number, total: number): string =>
			`${shown} z ${total} ${plural(total, { one: 'dzieła', few: 'dzieł', many: 'dzieł' })}`,
		search: 'Szukaj po tytule lub autorze',
		searchShort: 'Szukaj',
		sort: {
			label: 'Kolejność',
			recent: 'Ostatnio dodane',
			year: 'Od najstarszych',
			yearNewest: 'Od najnowszych',
			author: 'Według autorów'
		},
		grouping: {
			label: 'Grupuj',
			button: (levels: string): string => `Grupowanie: ${levels}`,
			off: 'wyłączone',
			hint: 'Kliknij jeszcze raz na najniższy zaznaczony poziom, żeby go wyłączyć.',
			steps: {
				era: 'Epoka',
				period: 'Okres',
				style: 'Styl'
			},
			noEra: 'Bez epoki',
			noPeriod: 'Bez okresu',
			noStyle: 'Bez stylu',
			collapseAll: 'Zwiń wszystkie',
			expandAll: 'Rozwiń wszystkie'
		},
		periods: {
			label: 'Epoki'
		},
		authors: {
			label: 'Autorzy'
		},
		add: 'Dodaj dzieło',
		welcome: {
			title: 'Twoje atelier jest jeszcze puste',
			text: 'Atelier to Twoja prywatna kolekcja dzieł, które poznajesz. Mogą to być obrazy zobaczone w muzeum, budowle z podróży albo rzeźby omawiane na wykładzie. Każde dzieło zapisujesz i opisujesz po swojemu. Z czasem z tych opisów powstaje mapa historii sztuki, którą tworzysz krok po kroku.',
			howTitle: 'Jak to działa?',
			steps: [
				{
					title: 'Dodaj dzieło',
					text: 'Zacznij od tytułu i autora, czyli od tego, co zwykle zapamiętujesz najpierw. Obraz dzieła możesz wyszukać w Wikimedia Commons albo dodać własne zdjęcie, na przykład zrobione w muzeum. Datę powstania, epokę, styl czy technikę uzupełnisz od razu albo wtedy, gdy dowiesz się o dziele więcej.'
				},
				{
					title: 'Opisuj i łącz',
					text: 'Wszystko, co wpisujesz przy dziełach, trafia do Kartoteki. Tam widzisz, które dzieła łączy ten sam autor, styl, epoka albo miejsce. Nowe pojęcia możesz zapisać w Słowniczku, a w notatkach odsyłać do innych dzieł i do wartości z Kartoteki.'
				},
				{
					title: 'Powtarzaj',
					text: 'Kiedy w atelier zbierze się dwadzieścia dzieł z obrazami, możesz zacząć powtórki. To krótkie codzienne sesje: widzisz dzieło i sprawdzasz, czy pamiętasz, co to jest. Dzieła, które rozpoznajesz bez trudu, wracają rzadziej, a te sprawiające kłopot częściej. Dzięki temu nauka zajmuje kilka minut dziennie.'
				}
			]
		},
		addFirst: 'Dodaj pierwsze dzieło',
		noResultsTitle: 'Nie udało się znaleźć żadnego pasującego dzieła',
		noResults: (query: string): string =>
			`Nic nie pasuje do „${query}”. Sprawdź pisownię albo wpisz krótszy fragment tytułu lub nazwiska.`,
		clearSearch: 'Wyczyść wyszukiwanie',
		loadErrorTitle: 'Nie udało się wczytać atelier',
		imagesUnavailableTitle: 'Nie wszystkie obrazy wczytały się poprawnie',
		imagesUnavailable: 'Część zdjęć nie jest teraz dostępna. Spróbuj jeszcze raz za chwilę.',
		retryImages: 'Spróbuj ponownie',
		year: (year: number, approximate: boolean): string =>
			`${approximate ? 'ok. ' : ''}${year < 0 ? `${-year} p.n.e.` : year}`,
		yearRange: (from: string, to: string): string => `${from} – ${to}`,
		span: (from: number, to: number, approximate: boolean): string => {
			const prefix = approximate ? 'ok. ' : '';
			if (from < 0 && to < 0) return `${prefix}${-from}–${-to} p.n.e.`;
			if (from > 0 && to > 0) return `${prefix}${from}–${to}`;
			const year = (value: number): string => (value < 0 ? `${-value} p.n.e.` : `${value} n.e.`);
			return `${prefix}${year(from)} – ${year(to)}`;
		},
		eraSpan: (from: number, to: number): string => {
			if (from < 0 && to < 0) return `${-from} – ${-to} p.n.e.`;
			const year = (value: number): string => (value < 0 ? `${-value} p.n.e.` : `${value}`);
			return `${year(from)} – ${year(to)}`;
		},
		filters: {
			title: 'Filtry',
			button: 'Filtry',
			buttonWithCount: (count: number): string => `Filtry (${count})`,
			viewButton: 'Widok',
			viewTitle: 'Widok',
			layout: 'Układ ściany na telefonie',
			layoutOne: 'Jedna kolumna',
			layoutTwo: 'Dwie kolumny',
			closePanel: 'Zwiń filtry',
			activeLabel: 'Aktywne filtry',
			clear: 'Wyczyść filtry',
			removeTag: (label: string): string => `Usuń filtr: ${label}`,
			moreTags: (count: number): string => `Pokaż wszystkie filtry, jeszcze ${count}`,
			noResultsTitle: 'Nie udało się znaleźć żadnego pasującego dzieła',
			noResults:
				'Żadne dzieło nie pasuje do wybranych przez Ciebie filtrów. Spróbuj zmienić kryteria filtrowania i wyszukać jeszcze raz.',
			noFavourites: 'Nie masz jeszcze żadnych ulubionych dzieł.',
			showResults: (count: number): string =>
				`Pokaż ${count} ${plural(count, { one: 'dzieło', few: 'dzieła', many: 'dzieł' })}`,
			fields: {
				eras: 'Epoka',
				types: 'Typ',
				years: 'Rok powstania',
				authors: 'Autorzy',
				periods: 'Okres',
				styles: 'Styl',
				materials: 'Materiał',
				locations: 'Miejsce',
				missing: 'Do uzupełnienia',
				favourites: 'Ulubione',
				seen: 'Widziane na żywo',
				wantToSee: 'Chcę zobaczyć',
				ticked: 'Zaznaczone'
			},
			ownField: 'Własne pole',
			tagFields: {
				eras: 'Epoka',
				types: 'Typ',
				years: 'Rok',
				authors: 'Autor',
				periods: 'Okres',
				styles: 'Styl',
				materials: 'Materiał',
				locations: 'Miejsce',
				missing: 'Do uzupełnienia',
				favourites: 'Ulubione',
				seen: 'Widziane na żywo',
				wantToSee: 'Chcę zobaczyć'
			},
			tag: (field: string, value: string): string => `${field} ${value}`,
			unknownAuthor: 'Autor nieznany',
			missing: {
				image: 'bez obrazu',
				year: 'bez roku',
				era: 'bez epoki',
				period: 'bez okresu',
				type: 'bez typu',
				outsideEra: 'rok poza epoką'
			},
			yearFrom: 'Od',
			yearTo: 'Do',
			beforeCommonEra: 'p.n.e.',
			yearsBetween: (from: number, to: number): string =>
				`${from < 0 ? `${-from} p.n.e.` : from}–${to < 0 ? `${-to} p.n.e.` : to}`,
			yearsFrom: (from: number): string => `od ${from < 0 ? `${-from} p.n.e.` : from}`,
			yearsTo: (to: number): string => `do ${to < 0 ? `${-to} p.n.e.` : to}`,
			searchValues: (field: string): string => `Szukaj: ${field.toLocaleLowerCase('pl')}`,
			showMore: 'Pokaż więcej',
			showLess: 'Pokaż mniej',
			valueCount: (name: string, count: number): string => `${name}, ${count}`
		}
	},
	artworkForm: {
		newTitle: 'Nowe dzieło',
		editTitle: (number: string): string => `Edytuj dzieło ${number}`,
		back: 'Wróć do atelier',
		notFoundTitle: (number: string): string => `Nie ma dzieła ${number}`,
		loadErrorTitle: 'Nie udało się wczytać dzieła',
		image: 'Obraz',
		addImage: 'Dodaj kolejny obraz',
		mainImage: 'Główne',
		setMainImage: 'Ustaw jako główne',
		imageSlot: (number: number, count: number): string => `Obraz ${number} z ${count}`,
		findImage: 'Znajdź obraz',
		ownImage: 'Dodaj własny',
		changeOwnImage: 'Zmień własny',
		ownImageTitle: 'Dodaj własny obraz',
		changeOwnImageTitle: 'Zmień własny obraz',
		removeImage: 'Usuń obraz',
		chooseFile: 'Wybierz plik z dysku',
		takePhoto: 'Zrób zdjęcie',
		fileHint: (formats: string, maxMegabytes: number): string =>
			`Akceptowalne formaty zdjęć to: ${formats}. Pliki większe niż ${maxMegabytes} MB zostaną automatycznie zmniejszone.`,
		pasteFromClipboard: 'Wklej ze schowka',
		pasteHintLead: 'Masz obraz w schowku? Po prostu naciśnij',
		pasteHintForm: 'wkleja obraz ze schowka',
		replaceImageTitle: 'Zastąpić obecny obraz?',
		replaceImageDescription: 'Wklejony obraz zajmie jego miejsce.',
		keepImage: 'Zostaw obecny',
		removeImageTitle: 'Usunąć obraz?',
		imageUrl: 'Jeśli wolisz, podaj po prostu adres obrazka',
		imageUrlPlaceholder: 'https://…',
		useImageUrl: 'Użyj',
		usingImageUrl: 'Wczytywanie…',
		ownImageCredit: 'Twój obraz, widoczny tylko dla Ciebie.',
		ownImageUrlCredit: (host: string): string =>
			`Twój obraz z adresu ${host}, widoczny tylko dla Ciebie.`,
		findImageHint: 'Wpisz tytuł i autora, żeby znaleźć obraz',
		chooseOtherImage: 'Wybierz inny',
		matchSearching: 'Wyszukiwanie obrazu w Wikidata…',
		matchFound: (details: string): string => `Z Wikidata: ${details}`,
		matchNone:
			'Nie udało się odnaleźć tego dzieła w Wikidata. Dodaj własny obraz z linku lub bezpośrednio z komputera.',
		title: 'Tytuł',
		authors: 'Autorzy',
		authorUnknown: 'Autor nieznany',
		year: 'Rok powstania',
		spanTitle: 'Lata powstania',
		spanSwitch: 'Od – do',
		spanFrom: 'Od',
		spanTo: 'Do',
		beforeCommonEraFrom: 'p.n.e. (od)',
		beforeCommonEraTo: 'p.n.e. (do)',
		beforeCommonEra: 'p.n.e.',
		yearApproximate: 'ok.',
		type: 'Typ',
		era: 'Epoka',
		period: 'Okres',
		periodLocked: 'Najpierw wybierz epokę.',
		style: 'Styl',
		styleLocked: 'Najpierw wybierz okres.',
		material: 'Materiał',
		location: 'Miejsce',
		notesPlaceholder: 'Co warto zapamiętać? Skąd znasz to dzieło?',
		notesLinkHint:
			'Wpisz @, żeby dodać odnośnik do autora, epoki albo miejsca, albo #, żeby dodać odnośnik do dzieła.',
		saveAndNext: 'Zapisz i dodaj kolejne',
		errorTitle: 'Nie udało się zapisać dzieła',
		saved: (number: string): string => `Zapisano dzieło ${number}.`,
		changesSaved: (number: string): string => `Zapisano zmiany w ${number}.`,
		discardTitle: 'Odrzucić zmiany?',
		keepEditing: 'Wróć do formularza',
		discard: 'Odrzuć'
	},
	eraDialog: {
		title: 'Rok nie pasuje do epoki',
		description: (date: string, range: boolean, era: string, years: string): string =>
			`${range ? 'Lata powstania' : 'Rok powstania'} ${date} ${range ? 'nie mieszczą' : 'nie mieści'} się w epoce „${era}” (${years}). Jeśli tak ma być, po prostu zapisz dzieło.`,
		back: 'Wróć do formularza',
		confirm: 'Zapisz mimo to'
	},
	fieldTypeDialog: {
		title: (count: number): string =>
			count === 1 ? 'Usunąć wartość pola?' : 'Usunąć wartości pól?',
		description: (names: string[], type: string | null): string => {
			const target = type ? `typu „${type}”` : 'dzieł bez typu';
			const listed = names.map((name) => `„${name}”`).join(', ');
			return names.length === 1
				? `Pole ${listed} nie dotyczy ${target}, więc jego wartość zostanie usunięta z tego dzieła.`
				: `Pola ${listed} nie dotyczą ${target}, więc ich wartości zostaną usunięte z tego dzieła.`;
		},
		back: 'Wróć do formularza',
		confirm: 'Usuń i zapisz'
	},
	duplicateDialog: {
		title: 'Masz już takie dzieło',
		description: (numbers: string, count: number, advice: string): string =>
			`W atelier ${count === 1 ? 'jest' : 'są'} już ${numbers} o tym samym tytule i autorach. ${advice}`,
		save: {
			advice: 'Jeśli to inne dzieło, po prostu je zapisz.',
			back: 'Wróć do formularza',
			confirm: 'Zapisz mimo to'
		},
		restore: {
			advice: 'Jeśli to inne dzieło, po prostu je przywróć.',
			back: 'Zostaw w Archiwum',
			confirm: 'Przywróć mimo to'
		}
	},
	artworkView: {
		previousImage: 'Poprzedni obraz',
		nextImage: 'Następny obraz',
		back: 'Atelier',
		addImage: 'Dodaj obraz',
		information: 'Informacje',
		showInformation: 'Pokaż informacje',
		hideInformation: 'Zwiń informacje',
		openImage: 'Powiększ obraz',
		swatFly: 'Odgoń muchę',
		closeImage: 'Zamknij powiększenie',
		empty: 'Nie wpisano',
		previous: 'Poprzednie dzieło',
		next: 'Następne dzieło',
		fromAlbum: (title: string): string => `Z albumu „${title}”`,
		newerInAlbum: 'Album ma nowszą wersję tego dzieła.',
		compareWithAlbum: 'Porównaj'
	},
	loupe: {
		label: 'Lupa',
		leave: 'Wyłącz lupę: Esc, prawy przycisk albo kliknięcie obok',
		unavailable: 'Rozdzielczość tego obrazu jest zbyt mała, żeby można było skorzystać z lupy.',
		tooLarge: 'Ten obraz z adresu jest zbyt duży, żeby można było skorzystać z lupy.',
		level: (level: number): string => `${level.toLocaleString('pl', { maximumFractionDigits: 1 })}×`
	},
	compare: {
		label: 'Porównaj',
		title: 'Porównanie',
		unavailable: 'Do porównania potrzebne są co najmniej dwa dzieła.',
		questionLead: 'Z czym porównać',
		questionEmpty: 'Które dzieła chcesz porównać?',
		search: 'Szukaj po tytule, autorze lub numerze',
		change: 'Zmień dzieło',
		swap: 'Zamień strony',
		loupeBoth: 'Lupa pokazuje to samo miejsce na obu obrazach',
		loadFailedTitle: 'Nie udało się wczytać porównania',
		loadingAtelier: 'Wczytywanie atelier…',
		newValue: 'nowa wartość',
		mine: 'Twoja wersja',
		album: 'Wersja z albumu',
		hint: 'Zaznacz, co ma trafić do Twojego dzieła.',
		same: 'takie samo w obu wersjach',
		empty: 'brak',
		images: 'Obrazy',
		imageNumber: (number: number): string => `Obraz ${number}`,
		keepNote: 'Zachowaj swoją notatkę',
		takeNote: 'Weź opis z albumu do notatki',
		ownNotes: 'Twoją notatkę',
		keep: (value: string): string => `Zachowaj: ${value}`,
		unchanged: 'Nic się nie zmieni',
		taken: (items: string): string => `Z albumu weźmiesz: ${items}`,
		removed: (items: string): string => `Usuniesz: ${items}`,
		takenFields: {
			title: 'tytuł',
			date: 'rok powstania',
			era: 'epokę',
			type: 'typ',
			period: 'okres',
			location: 'miejsce',
			notes: 'opis do notatki'
		},
		takenItems: {
			authors: (count: number): string =>
				count === 1
					? 'autora'
					: `${count} ${plural(count, { one: 'autora', few: 'autorów', many: 'autorów' })}`,
			styles: (count: number): string =>
				count === 1
					? 'styl'
					: `${count} ${plural(count, { one: 'styl', few: 'style', many: 'stylów' })}`,
			materials: (count: number): string =>
				count === 1
					? 'materiał'
					: `${count} ${plural(count, { one: 'materiał', few: 'materiały', many: 'materiałów' })}`,
			images: (count: number): string =>
				`${count} ${plural(count, { one: 'obraz', few: 'obrazy', many: 'obrazów' })}`
		},
		saveChanges: 'Zapisz zmiany',
		albumEntryMissing: 'Tego dzieła nie ma w albumie.'
	},
	palette: {
		label: 'Paleta barw',
		hide: 'Ukryj paletę barw',
		unreadable: 'Ten obraz nie pozwala odczytać swoich kolorów.',
		collecting: 'Zbieranie kolorów…',
		colour: (hex: string, percent: number): string => `${hex}, ${percent}%`
	},
	favourite: {
		add: 'Dodaj do ulubionych',
		remove: 'Usuń z ulubionych',
		added: 'Dodano do ulubionych.',
		removed: 'Usunięto z ulubionych.',
		failed: 'Nie udało się zapisać zmiany. Spróbuj jeszcze raz.'
	},
	wantToSee: {
		add: 'Chcę zobaczyć na żywo',
		remove: 'Usuń z „Chcę zobaczyć”',
		added: 'Dodano do dzieł, które chcesz zobaczyć.',
		removed: 'Usunięto z dzieł, które chcesz zobaczyć.'
	},
	review: {
		title: 'Powtórki',
		lead: 'Codziennie trafiają tu dzieła do powtórki: nowe z Twojego atelier i te, które warto sobie przypomnieć. Im lepiej pamiętasz dzieło, tym rzadziej wraca.',
		loadErrorTitle: 'Nie udało się wczytać powtórek',
		startErrorTitle: 'Nie udało się rozpocząć sesji powtórkowej',
		waiting: (count: number): string => `Na dziś do powtórki zaplanowane masz ${workCount(count)}`,
		planKnown: (count: number): string =>
			`${count} ${plural(count, { one: 'powracające', few: 'powracające', many: 'powracających' })}`,
		planFresh: (count: number): string =>
			`${count} ${plural(count, { one: 'nowe', few: 'nowe', many: 'nowych' })}`,
		streakCaption: 'Twoja seria powtórek',
		streakDays: (days: number): string =>
			plural(days, { one: 'dzień z rzędu', few: 'dni z rzędu', many: 'dni z rzędu' }),
		weekdays: ['nd', 'pn', 'wt', 'śr', 'cz', 'pt', 'sb'],
		today: 'dziś',
		streakWeek: (days: number, today: boolean): string =>
			`Ostatni tydzień: powtórki przez ${days} ${plural(days, { one: 'dzień', few: 'dni', many: 'dni' })} z rzędu, ${today ? 'także dziś' : 'dziś jeszcze bez powtórki'}.`,
		allDoneTitle: 'Nic nowego do powtórki',
		allDone: (when: string): string => `Kolejne dzieła będą na Ciebie czekać ${when}.`,
		tooFewTitle: (minimum: number): string =>
			`Powtórki staną się dostępne przy ${minimum} dziełach`,
		tooFew: (minimum: number, missing: number): string =>
			`Sesje powtórkowe potrzebują co najmniej ${minimum} dzieł z obrazami w Twoim atelier. Obecnie brakuje ich jeszcze ${missing}.`,
		options: 'Zmień zakres lub formę',
		scope: 'Co powtarzamy?',
		scopes: {
			all: 'Cała kolekcja'
		},
		form: 'W jakiej formie?',
		forms: {
			mixed: 'Mieszane',
			flashcards: 'Fiszki',
			quizzes: 'Quizy'
		},
		formHints: {
			mixed:
				'Domyślny tryb łączący quizy dla dzieł, które dopiero zaczynasz powtarzać, i fiszki dla takich, które możesz pamiętać już całkiem dobrze.',
			flashcards:
				'Wyłącznie fiszki, w których samodzielnie przypominasz sobie informacje o dziele, a następnie odkrywasz kartę i oceniasz, jak Ci poszło.',
			quizzes: 'Wyłącznie pytania, w których wybierasz poprawną spośród czterech odpowiedzi.'
		},
		start: 'Zacznij powtórkę',
		preparing: 'Przygotowywanie rundy…',
		free: 'Powtórka swobodna',
		freeHint:
			'Dodatkowa runda losowo wybranych dzieł, które już powtarzasz. Nie zmienia planu powtórek ani nie wpływa na obecną serię.',
		freeTag: 'Tryb swobodny',
		knowledge: 'Jak dobrze znasz swoje atelier?',
		knowledgeGroups: {
			settled: { label: 'Utrwalone', hint: 'Pamiętasz je dłużej niż tydzień.' },
			learning: {
				label: 'W trakcie nauki',
				hint: 'Powtórki rozpoczęte, ale jeszcze się utrwalają.'
			},
			fresh: { label: 'Nowe', hint: 'Czekają na pierwszą powtórkę.' }
		},
		troubles: 'Ostatnio sprawiały kłopot',
		stop: 'Przerwij',
		stopTitle: 'Przerwać teraz?',
		stopDescription: 'Twoje odpowiedzi do tej pory są już zapisane.',
		freeStopDescription: 'Odpowiedzi w powtórce swobodnej nie są zapisywane.',
		keepGoing: 'Powtarzaj dalej',
		progress: (position: number, total: number): string => `${position} z ${total}`,
		progressLabel: 'Postęp powtórki',
		flashcard: {
			question: 'Czy poznajesz to dzieło?',
			hint: 'Spróbuj przypomnieć sobie jak najwięcej szczegółów dotyczących tego dzieła sztuki: tytuł, autora, czas i styl, w którym powstało. Następnie odkryj kartę z informacjami i oceń, jak dobrze je pamiętasz.',
			imageAlt: 'Dzieło do rozpoznania',
			reveal: 'Odkryj kartę',
			rate: 'Jak dobrze pamiętasz to dzieło?',
			notes: 'Twoja notatka'
		},
		quiz: {
			imageQuestion: { start: 'Gdzie znajduje się', end: '?' },
			imageHint: 'Wybierz właściwe dzieło.',
			imageAlt: (position: number): string => `Obraz ${position}`,
			openImage: (position: number): string => `Powiększ obraz ${position}`,
			titleQuestion: 'Jaki tytuł nosi to dzieło sztuki?',
			authorQuestion: 'Kto jest autorem tego dzieła?',
			styleQuestion: 'W jakim stylu powstało to dzieło?',
			styleHint: 'Zwróć uwagę na formę, materiał i kompozycję.',
			pinQuestion: 'Co to jest?',
			typedQuestion: 'Jak nazywa się to dzieło?',
			typedHint: 'Zacznij wpisywać tytuł, a następnie wybierz pasującą podpowiedź z listy.',
			typedLabel: 'Tytuł dzieła',
			typedEmpty: 'Żadne dzieło w atelier nie ma takiego tytułu.',
			typedCheck: 'Sprawdź tytuł',
			definitionTag: 'Pytanie dodatkowe ze Słowniczka',
			symbolTag: 'Pytanie dodatkowe z atlasu symboli',
			symbolQuestions: {
				symbol: 'Co przedstawia ten detal?',
				meaning: 'Jakie znaczenie ma tu ten symbol?',
				attribute: 'Do kogo należy ten atrybut?'
			},
			noteTag: 'Pytanie dodatkowe z notatek',
			pairTag: 'Pytanie dodatkowe z mylonych par',
			pairQuestion: {
				author: (name: string): string => `Autorem którego z tych dzieł jest ${name}?`,
				style: (name: string): string => `Styl którego z tych dzieł to ${name}?`
			},
			pairOther: (name: string): string => `Drugie dzieło: ${name}.`,
			pairRetry: 'Ta para wróci jeszcze w tej sesji.',
			relationTag: 'Pytanie dodatkowe z powiązań',
			relationQuestions: {
				studyFrom: 'Do jakiego dzieła powstało studium lub projekt',
				studyTo: 'Które dzieło jest studium lub projektem do dzieła',
				copyFrom: 'Kopią lub reprodukcją jakiego dzieła jest',
				copyTo: 'Które dzieło jest kopią lub reprodukcją dzieła',
				version: 'Które dzieło jest inną wersją dzieła',
				partFrom: 'Częścią jakiego dzieła jest',
				partTo: 'Które dzieło jest częścią dzieła',
				insideFrom: 'W jakim dziele znajduje się',
				insideTo: 'Które dzieło znajduje się w dziele',
				referenceFrom: 'Do jakiego dzieła nawiązuje',
				referenceTo: 'Które dzieło nawiązuje do dzieła'
			},
			pupilQuestions: {
				pupilFrom: 'Kto był nauczycielem autora tego dzieła?',
				pupilTo: 'Kto był uczniem autora tego dzieła?'
			},
			relationRetry: 'To powiązanie wróci jeszcze w tej sesji.',
			noteQuestion: 'Jakiego pojęcia brakuje w Twojej notatce?',
			noteSource: 'Z notatki do dzieła',
			showArtwork: 'Pokaż dzieło',
			definitionQuestion: 'Jakie pojęcie opisuje ta definicja?',
			maskedTerm: 'ukryte pojęcie',
			definitionRetry: 'To pytanie wróci jeszcze w tej sesji.',
			symbolRetry: 'Ten detal wróci jeszcze w tej sesji.',
			pinHint: 'Wybierz pojęcie, które pasuje do zaznaczonego na zdjęciu miejsca.',
			options: 'Odpowiedzi',
			right: 'Tak, to',
			wrong: 'Nie, to',
			retry: 'To dzieło wróci jeszcze w tej sesji.',
			rightOption: 'dobra odpowiedź',
			chosenOption: 'Twój wybór',
			next: 'Następne',
			reasons: {
				author: 'ten sam autor',
				style: 'ten sam styl',
				period: 'ten sam okres'
			},
			reasonLabels: {
				author: 'Ten sam autor',
				style: 'Ten sam styl',
				period: 'Ten sam okres'
			}
		},
		year: {
			tag: 'Odgadnij datę powstania',
			question: 'Kiedy powstało to dzieło?',
			hint: (era: string, years: string): string =>
				`Dzieło pochodzi z ${era} (${years}). Gdzie je umieścisz?`,
			eras: {
				prehistory: 'prehistorii',
				antiquity: 'starożytności',
				middle_ages: 'średniowiecza',
				early_modern: 'nowożytności',
				modern: 'nowoczesności',
				contemporary: 'współczesności'
			},
			slider: 'Rok powstania dzieła',
			earlier: 'Rok wcześniej',
			later: 'Rok później',
			check: 'Sprawdź rok',
			results: {
				3: 'Świetne wyczucie.',
				2: 'Blisko.',
				1: 'Tym razem daleko.'
			},
			made: (when: string): string => `Dzieło powstało ${when}.`,
			when: (years: string, span: boolean): string =>
				span ? `w latach ${years}` : `w roku ${years}`,
			miss: (guess: string, years: number, late: boolean): string =>
				`Strzał w rok ${guess} to o ${years} ${plural(years, { one: 'rok', few: 'lata', many: 'lat' })} za ${late ? 'późno' : 'wcześnie'}.`,
			inside: (guess: string, span: boolean): string =>
				span
					? `Twój rok ${guess} mieści się w latach powstania.`
					: `Strzał w rok ${guess} to dokładnie ten rok.`,
			axis: 'Oś epoki z prawdziwymi latami dzieła i Twoim strzałem'
		},
		event: {
			tag: 'Pytanie dodatkowe z Kalendarium',
			questions: {
				year: 'Kiedy miało miejsce to wydarzenie historyczne?',
				start: 'Kiedy zaczęło się to wydarzenie historyczne?',
				end: 'Kiedy skończyło się to wydarzenie historyczne?'
			},
			hint: (era: string): string =>
				`Wydarzenie miało miejsce w granicach ${era}. Gdzie na osi czasu tej epoki powinno się ono znaleźć?`,
			slider: 'Rok wydarzenia',
			made: {
				year: (year: string): string => `To wydarzenie miało miejsce w roku ${year}.`,
				start: (year: string): string => `To wydarzenie zaczęło się w roku ${year}.`,
				end: (year: string): string => `To wydarzenie skończyło się w roku ${year}.`
			}
		},
		order: {
			tag: 'Ułóż chronologicznie',
			question: 'W jakiej kolejności powstały te dzieła?',
			hint: 'Przeciągaj obrazy tak, aby ułożyć je w kolejności od najstarszego do najnowszego',
			hintTap:
				'Zaznacz dzieła po kolei, od najstarszego do najnowszego. Ponowne kliknięcie wycofa zaznaczenie.',
			keyboardHint:
				'Z klawiatury: wybierz obraz Tabem, chwyć Spacją, przesuń strzałkami i puść Spacją.',
			oldest: 'Najstarsze',
			newest: 'Najnowsze',
			imageAlt: 'Dzieło do ułożenia',
			place: (place: number, of: number): string => `Dzieło na miejscu ${place} z ${of}`,
			lifted: 'Chwycone. Strzałki przesuwają, Spacja puszcza, Escape przerywa.',
			moved: (place: number, of: number): string => `Miejsce ${place} z ${of}.`,
			dropped: (place: number): string => `Odłożone na miejscu ${place}.`,
			check: 'Sprawdź kolejność',
			shouldBe: (place: number): string => `powinno być ${place}`,
			right: 'Świetnie, kolejność się zgadza.',
			some: (right: number, of: number): string =>
				`Prawie: ${right} z ${of} dzieł ${right === 1 ? 'trafiło' : 'trafiły'} na swoje miejsce.`,
			none: 'Tym razem żadne dzieło nie trafiło na swoje miejsce.',
			trueOrder: 'Prawdziwa kolejność',
			axis: 'Oś z czterema dziełami w ich prawdziwych odstępach'
		},
		roundTitle: (count: number, minutes: number): string =>
			`${count} ${plural(count, { one: 'dzieło powtórzone', few: 'dzieła powtórzone', many: 'dzieł powtórzonych' })} w ${minuteCount(minutes)}`,
		roundLines: {
			years: 'Trafiony rok powstania:',
			orders: 'Poprawnie chronologicznie ułożone dzieła:',
			definitions: 'Poprawnie odgadnięte pojęcia:',
			symbols: 'Poprawnie rozpoznane symbole:',
			events: 'Trafione daty z Kalendarium:',
			notes: 'Poprawnie uzupełnione luki w notatkach:',
			pairs: 'Poprawnie rozróżnione pary:',
			relations: 'Poprawnie wskazane powiązania:'
		},
		roundScore: (right: number, asked: number): string => `${right}/${asked}`,
		tomorrowStart: (count: number): string =>
			`Jutro ${plural(count, { one: 'będzie', few: 'będą', many: 'będzie' })} czekać na Ciebie`,
		tomorrowEnd: (count: number): string =>
			`${plural(count, { one: 'dzieło', few: 'dzieła', many: 'dzieł' })} do powtórki`,
		freePlan: 'Plan powtórek się nie zmienił.',
		ratings: {
			1: 'Nie wiem',
			2: 'Prawie',
			3: 'Wiem'
		},
		saveErrorTitle: 'Nie udało się zapisać odpowiedzi',
		saveFailed: 'Nie udało się zapisać odpowiedzi. Spróbuj jeszcze raz.',
		extraSaveFailed: 'Nie udało się zapisać odpowiedzi.',
		done: 'Gotowe',
		groups: {
			1: 'Do poprawki',
			2: 'Prawie',
			3: 'Opanowane'
		},
		nextRound: (count: number): string => `Następna runda (${count})`,
		freeNextRound: 'Kolejna runda swobodna'
	},
	imageSearch: {
		title: 'Które to dzieło?',
		description: (title: string, authors: string): string =>
			`Obrazy pasujące do „${title}”${authors ? `, ${authors}` : ''}. Kliknij ten, który chcesz dodać.`,
		searching: 'Wyszukiwanie obrazów…',
		empty:
			'Nie udało się odnaleźć dzieła o takim tytule. Sprawdź pisownię albo dodaj własny obraz.',
		sameArtwork: 'Obrazy tego dzieła',
		otherArtworks: 'Inne dzieła o tym tytule',
		more: 'Pokaż więcej',
		none: 'Żadne z tych',
		errorTitle: 'Nie udało się przeszukać Wikidata',
		retry: 'Wyszukaj jeszcze raz',
		century: (century: string, beforeCommonEra: boolean): string =>
			`${century} w.${beforeCommonEra ? ' p.n.e.' : ''}`,
		personTitle: 'Który to autor?',
		personDescription: (name: string): string =>
			`Wyniki z Wikidata dla „${name}”. Kliknij portret, który chcesz dodać.`,
		personEmpty:
			'Nie udało się odnaleźć portretu takiej postaci. Sprawdź pisownię albo dodaj własny portret.',
		personNone: 'Żaden z tych'
	},
	imageSearchErrors: {
		rateLimited: 'Wikidata dostaje teraz sporo zapytań. Odczekaj chwilę i spróbuj jeszcze raz.',
		network: 'Nie udało się połączyć z Wikidata. Sprawdź internet i spróbuj jeszcze raz.',
		failed: 'Wikidata nie odpowiedziała poprawnie. Spróbuj jeszcze raz za chwilę.'
	},
	artworkTypes: {
		architecture: 'Architektura',
		painting: 'Malarstwo',
		sculpture: 'Rzeźba',
		drawing: 'Rysunek',
		printmaking: 'Grafika',
		applied_arts: 'Sztuka użytkowa',
		photography: 'Fotografia',
		other: 'Inne'
	},
	eraBounds: {
		open: 'Dostosuj granice epoki',
		title: 'Ramy czasowe epoki',
		hint: 'Atelier przyjmuje standardowe ramy epok, ale to nie jedyne słuszne podejście. Jeśli chcesz, możesz je dostosować. Pamiętaj, że może to wpłynąć na zakres powtórek, a epoka przypisana już do dzieła nie zmieni się. Żeby zapewnić ciągłość biegu historii, sąsiednie epoki automatycznie dopasują się do nowych granic.',
		start: 'Początek',
		end: 'Koniec',
		startBeforeCommonEra: 'Początek p.n.e.',
		endBeforeCommonEra: 'Koniec p.n.e.',
		restore: 'Przywróć domyślne',
		yearRequired: 'Wpisz rok.',
		after: (year: string): string => `Rok musi być późniejszy niż ${year}.`,
		before: (year: string): string => `Rok musi być wcześniejszy niż ${year}.`,
		afterStart: 'Koniec musi być później niż początek.',
		previousMoves: (era: string, year: string): string =>
			`Po tej zmianie ${era} będzie się kończyć w ${year}.`,
		nextMoves: (era: string, year: string): string =>
			`Po tej zmianie ${era} będzie się zaczynać w ${year}.`,
		confirm: {
			title: 'Zapisać nowe ramy epoki?',
			description: (count: number): string =>
				`Po zmianie ${plural(count, { one: 'jedno dzieło wyjdzie', few: `${count} dzieła wyjdą`, many: `${count} dzieł wyjdzie` })} poza ramy swojej epoki. Nadal ${count === 1 ? 'będzie' : 'będą'} do niej przypisane i wpłynie to jedynie na zakres powtórek. Przypisanie dzieła do epoki możesz zmienić jedynie ręcznie.`,
			save: 'Zapisz'
		},
		outside: (count: number): string =>
			`${plural(count, { one: 'Jedno dzieło wychodzi', few: `${count} dzieła wychodzą`, many: `${count} dzieł wychodzi` })} poza ramy swojej epoki. Kliknij, aby przyjrzeć się im bliżej.`
	},
	eraYears: {
		until: (year: string): string => `do ${year}`,
		from: (year: string): string => `od ${year}`
	},
	eras: {
		prehistory: { name: 'prehistoria' },
		antiquity: { name: 'starożytność' },
		middle_ages: { name: 'średniowiecze' },
		early_modern: { name: 'nowożytność' },
		modern: { name: 'nowoczesność' },
		contemporary: { name: 'współczesność' }
	},
	collectionErrors: {
		network:
			'Nie udało się połączyć z serwerem. Sprawdź swoje połączenie z internetem i odśwież stronę.'
	},
	artworkErrors: {
		titleRequired: 'Wpisz tytuł dzieła.',
		authorRequired: 'Dodaj autora albo zaznacz opcję „Autor nieznany”.',
		yearRequired: 'Wpisz rok, żeby zaznaczyć „p.n.e.” albo „ok.”.',
		spanEndRequired: 'Wpisz rok końcowy.',
		spanOrder: 'Rok końcowy nie może być wcześniejszy niż początkowy.',
		yearInvalid: 'Rok to liczba całkowita od 1 w górę. Dla lat przed naszą erą zaznacz „p.n.e.”.',
		yearTooEarly: 'Rok przed naszą erą może sięgać najwyżej 3 000 000 p.n.e.',
		yearTooLate: 'Rok nie może być późniejszy niż 2500.',
		invalid: 'Niektóre pola się nie zgadzają. Sprawdź je i zapisz jeszcze raz.',
		conflict:
			'Nie udało się zapisać, bo dane zmieniły się w międzyczasie. Odśwież stronę i spróbuj jeszcze raz.',
		notFound: 'Nie ma takiego dzieła w Twoim atelier. Mogło trafić do Archiwum.'
	},
	ownImageErrors: {
		fileType: (formats: string): string =>
			`Tego pliku nie da się dodać jako obrazu. Wybierz zdjęcie w jednym z akceptowanych formatów: ${formats}.`,
		fileTooLarge: (maxMegabytes: number): string =>
			`Ten plik ma więcej niż ${maxMegabytes} MB. Wybierz mniejszy.`,
		shrinkFailed: 'Nie udało się zmniejszyć tego obrazu. Wybierz mniejszy.',
		fileUnreadable: 'Nie udało się otworzyć tego obrazu. Wybierz inny plik.',
		clipboardEmpty:
			'W schowku nie ma teraz obrazu. Skopiuj go albo zrób zrzut ekranu i spróbuj jeszcze raz.',
		clipboardDenied:
			'Przeglądarka nie pozwoliła zajrzeć do schowka. Naciśnij Ctrl+V albo wybierz plik z dysku.',
		urlRequired: 'Wklej adres obrazka.',
		urlInvalid: 'Wklej pełny adres obrazka, zaczynający się od https://.',
		urlUnreadable:
			'Nie udało się wczytać obrazka z tego adresu. Sprawdź, czy prowadzi wprost do obrazka.',
		uploadNetwork: 'Nie udało się wysłać obrazu. Sprawdź internet i spróbuj jeszcze raz.',
		uploadFailed: 'Nie udało się wysłać obrazu. Spróbuj jeszcze raz za chwilę.',
		quotaFull: (quotaMegabytes: string): string =>
			`Ten plik nie zmieści się w ${quotaMegabytes} MB na Twoje zdjęcia. Dodaj obraz z linku albo usuń niepotrzebne zdjęcia. Miejsce zwolni się w ciągu doby.`
	},
	announcements: {
		label: 'Komunikat',
		dismiss: 'Zamknij',
		dismissLabel: 'Zamknij komunikat'
	},
	newVersion: {
		message: 'Pojawiła się nowa wersja aplikacji. Odśwież stronę, żeby z niej skorzystać.',
		reload: 'Odśwież'
	},
	legal: {
		terms: 'Regulamin',
		privacy: 'Polityka prywatności',
		linksLabel: 'Dokumenty',
		version: (date: string): string => `Obowiązuje od ${date}.`,
		consentAccept: 'Akceptuję',
		consentTerms: 'Regulamin',
		consentDeclare: 'i oświadczam, że zapoznałem(-am) się z',
		consentPrivacy: 'Polityką prywatności',
		consentRequired: 'Zaakceptuj Regulamin, żeby założyć konto.',
		updateTitle: 'Regulamin i Polityka prywatności zostały zmienione',
		updateDescription: (date: string): string =>
			`Nowa wersja obowiązuje od ${date}. Przeczytaj zmiany i zaakceptuj Regulamin, żeby dalej korzystać z atelier. Jeśli nie akceptujesz zmian, możesz pobrać kopię atelier i usunąć konto w ustawieniach.`,
		updateAccept: 'Akceptuję',
		updateSettings: 'Przejdź do ustawień',
		accepted: (date: string): string => `Zaakceptowana wersja Regulaminu: ${date}`,
		acceptFailed: 'Nie udało się zapisać akceptacji. Spróbuj jeszcze raz.'
	},
	limits: {
		artworks: (limit: number): string =>
			`W atelier zmieści się ${limit} dzieł, razem z tymi w Archiwum. Usuń z Archiwum te, których już nie potrzebujesz, żeby dodać nowe.`,
		categoryValues: (limit: number): string =>
			`W Kartotece zmieści się ${limit} wartości. Usuń te, których nie ma przy żadnym dziele, żeby dodać nowe.`,
		glossaryEntries: (limit: number): string =>
			`W Słowniczku zmieści się ${limit} pojęć. Usuń te, których już nie potrzebujesz, żeby dodać nowe.`,
		symbols: (limit: number): string =>
			`W atlasie symboli zmieści się ${limit} symboli. Usuń te, których już nie potrzebujesz, żeby dodać nowe.`,
		timelineEvents: (limit: number): string =>
			`W Kalendarium zmieści się ${limit} wydarzeń. Usuń te, których już nie potrzebujesz, żeby dodać nowe.`,
		visits: (limit: number): string =>
			`W Kronice zmieści się ${limit} wizyt. Usuń te, których już nie potrzebujesz, żeby dodać nowe.`,
		exhibitions: (limit: number): string =>
			`W atelier zmieści się ${limit} wystaw, razem z tymi w Archiwum. Usuń z Archiwum te, których już nie potrzebujesz.`,
		artworkFields: (limit: number): string =>
			`W atelier zmieści się ${limit} własnych pól. Usuń te, których już nie potrzebujesz, żeby dodać nowe.`,
		artworkValues: (limit: number): string =>
			`Dzieła w atelier mogą mieć razem ${limit} wartości z Kartoteki. Usuń z dzieł te, których już nie potrzebujesz, żeby dodać nowe.`,
		visitArtworks: (limit: number): string =>
			`Wizyty w Kronice mogą mieć razem ${limit} obejrzanych dzieł. Usuń z wizyt te, których już nie potrzebujesz, żeby dodać nowe.`,
		artworkFieldEntries: (limit: number): string =>
			`Dzieła w atelier mogą mieć razem ${limit} wpisów we własnych polach. Usuń te, których już nie potrzebujesz, żeby dodać nowe.`,
		reviewAnswers: (limit: number): string =>
			`W ciągu doby zmieści się ${limit} odpowiedzi w powtórkach. Zrób przerwę i wróć później.`,
		feedback: (limit: number): string =>
			`W ciągu doby można wysłać ${limit} zgłoszeń. Wróć z kolejnym później.`
	},
	cardIndex: {
		title: 'Kartoteka',
		openInCardIndex: 'Otwórz w kartotece',
		lead: 'Kartoteka pozwala Ci porządkować epoki, okresy, style, autorów, miejsca i wydarzenia. Możesz też dodawać własne pola, żeby dokładniej opisywać swoją kolekcję.',
		loadErrorTitle: 'Nie udało się wczytać Kartoteki',
		tabsLabel: 'Rodzaje wartości',
		tabs: {
			timeline: 'Okresy i style',
			material: 'Materiały',
			author: 'Autorzy',
			location: 'Miejsca',
			events: 'Wydarzenia',
			own: 'Własne pola'
		},
		emptyEra: 'W tej epoce nie ma jeszcze okresów.',
		emptyEraAuthors: 'Żaden autor nie ma jeszcze dzieła z tej epoki.',
		emptyEraEvents: 'Nie ma jeszcze Twoich wydarzeń z tej epoki.',
		authorsWithoutEra: 'Autorzy bez dzieł z epoką',
		periodsWithoutEra: 'Okresy bez epoki',
		stylesWithoutPeriod: 'Style bez okresu',
		placesWithoutCountry: 'Miejsca bez kraju',
		emptyTimeline:
			'Nie ma tu jeszcze okresów ani stylów. Dodaj pierwszy tutaj albo wpisz go przy dziele.',
		emptyList: {
			material: 'Nie ma tu jeszcze materiałów. Dodaj pierwszy tutaj albo wpisz go przy dziele.',
			author: 'Nie ma tu jeszcze autorów. Dodaj pierwszego tutaj albo wpisz go przy dziele.',
			location: 'Nie ma tu jeszcze miejsc. Dodaj pierwsze tutaj albo wpisz je przy dziele.'
		},
		emptyEvents: 'Nie ma tu jeszcze wydarzeń. Dodaj pierwsze, a pojawi się też w Kalendarium.',
		eventsAdd: 'Dodaj wydarzenie',
		eventKinds: { single: 'Wydarzenie', span: 'Okres' },
		search: {
			material: 'Szukaj materiału',
			author: 'Szukaj autora',
			location: 'Szukaj miejsca',
			events: 'Szukaj wydarzenia',
			timeline: 'Szukaj okresu lub stylu'
		},
		sortLabel: 'Sortuj',
		add: {
			material: 'Dodaj materiał',
			author: 'Dodaj autora',
			location: 'Dodaj miejsce',
			period: 'Dodaj okres',
			style: 'Dodaj styl'
		},
		sorts: {
			name: 'Według nazwy',
			count: 'Według liczby dzieł',
			oldest: 'Od najstarszych',
			newest: 'Od najnowszych',
			country: 'Według kraju'
		},
		noResults: (query: string): string =>
			`Nic nie pasuje do „${query}”. Sprawdź pisownię albo wpisz krótszy fragment nazwy.`,
		openValue: (name: string, count: string): string => `${name}, ${count}`,
		kinds: {
			period: {
				name: 'Okres',
				accusative: 'okres',
				genitive: 'okresu',
				demonstrative: 'Ten okres',
				other: 'innym okresem'
			},
			style: {
				name: 'Styl',
				accusative: 'styl',
				genitive: 'stylu',
				demonstrative: 'Ten styl',
				other: 'innym stylem'
			},
			material: {
				name: 'Materiał',
				accusative: 'materiał',
				genitive: 'materiału',
				demonstrative: 'Ten materiał',
				other: 'innym materiałem'
			},
			author: {
				name: 'Autor',
				accusative: 'autora',
				genitive: 'autora',
				demonstrative: 'Ten autor',
				other: 'innym autorem'
			},
			location: {
				name: 'Miejsce',
				accusative: 'miejsce',
				genitive: 'miejsca',
				demonstrative: 'To miejsce',
				other: 'innym miejscem'
			}
		},
		mergeConfirm: {
			title: (merged: string, kept: string): string => `Połączyć „${merged}” z „${kept}”?`,
			unused: (merged: string): string =>
				`Żadne dzieło nie ma teraz przypisanej wartości „${merged}”, więc zmieni się tylko Kartoteka: „${merged}” z niej zniknie.`,
			assigned: (merged: string, kept: string, count: number, kind: string): string =>
				`Wszystkie dzieła z wartością „${merged}” (${count}) przypiszą się do ${kind} „${kept}”.`,
			periodAssigned: (merged: string, kept: string, count: number): string =>
				`${workCount(count)} z „${merged}” ${count === 1 ? 'przypisze' : 'przypiszą'} się do „${kept}”, a „${merged}” zniknie z Kartoteki.`,
			visits: (merged: string, kept: string, count: number): string =>
				`Wizyty w „${merged}” (${count}) przeniosą się do „${kept}”.`,
			places: (merged: string, kept: string, count: number): string =>
				`Miejsca w „${merged}” (${count}) przeniosą się do „${kept}”.`,
			periodLinks: (merged: string, kept: string): string =>
				`Epoki i style okresu „${merged}” dołączą do „${kept}”.`,
			pageContent: (merged: string): string =>
				`Podsumowanie, notatki i pozostałe informacje o „${merged}” zostaną usunięte.`,
			irreversible: 'Tej akcji nie będzie można cofnąć.',
			merging: 'Łączenie…'
		},
		moveConfirm: {
			title: 'Przenieść dzieła do innej epoki?',
			toEra: (period: string, from: string, count: number, to: string): string =>
				`${workCount(count)} z okresem „${period}” ${count === 1 ? 'jest' : 'są'} teraz w epoce ${from}. Po zapisie ${count === 1 ? 'przeniesie się' : 'przeniosą się'} do epoki ${to}.`,
			toNone: (period: string, from: string, count: number): string =>
				`${workCount(count)} z okresem „${period}” ${count === 1 ? 'jest' : 'są'} teraz w epoce ${from}. Po zapisie ${count === 1 ? 'zostanie' : 'zostaną'} bez epoki. Okres i style się nie zmienią.`,
			toPicked: (period: string, from: string, count: number): string =>
				`${workCount(count)} z okresem „${period}” ${count === 1 ? 'jest' : 'są'} teraz w epoce ${from}. Wybierz epokę, do której ${count === 1 ? 'ma' : 'mają'} trafić po zapisie.`,
			pick: 'Do której epoki mają trafić?',
			pickRequired: 'Wybierz epokę.',
			confirm: 'Zapisz i przenieś'
		},
		deleteConfirm: {
			title: (kind: string, name: string): string => `Usunąć ${kind} „${name}”?`,
			description: 'Żadne dzieło go nie używa, więc zniknie z Kartoteki razem z powiązaniami.'
		},
		merged: (name: string): string => `Połączono z „${name}”.`,
		deleted: (name: string): string => `Usunięto „${name}”.`,
		errors: {
			notFound: 'Nie ma już takiej wartości. Odśwież stronę.',
			changed: 'Coś zmieniło się w międzyczasie. Odśwież stronę i spróbuj jeszcze raz.',
			cityMerge: 'To miasto ma swoje miejsca. Możesz je połączyć tylko z innym miastem.',
			cityType:
				'To miasto ma swoje miejsca, więc musi zostać miastem. Najpierw zmień miasto tych miejsc.',
			cityName:
				'Masz już miejsce o tej nazwie, ale innego typu. Zmień jego typ na „Miasto” albo wybierz inne miasto.',
			citySelf:
				'To miejsce nie może być swoim własnym miastem. Wybierz inne miasto albo zmień typ tego miejsca na „Miasto”.',
			cityTripsType: 'To miasto ma swoje podróże w Kronice, więc musi zostać miastem.',
			cityTripsMerge:
				'To miasto ma swoje podróże w Kronice. Możesz je połączyć tylko z innym miastem.'
		}
	},
	ownFields: {
		empty:
			'Nie masz jeszcze żadnych własnych pól. Dodaj pole, aby zobaczyć je przy wszystkich swoich dziełach.',
		intro:
			'Własne pola to dodatkowe informacje przy dziełach. Każde pole może dotyczyć wszystkich typów dzieł albo tylko wybranych.',
		reorder: 'Zmień kolejność',
		reorderDone: 'Gotowe',
		reorderHint: 'W tej kolejności pola stoją w formularzu dzieła.',
		moveFieldUp: (name: string): string => `Przesuń „${name}” wyżej`,
		moveFieldDown: (name: string): string => `Przesuń „${name}” niżej`,
		page: {
			kind: 'Własne pole',
			appliesTo: 'Dotyczy dzieł typu',
			allTypes: 'Wszystkie typy',
			noList: 'To pole nie ma listy wartości, wpisujesz je przy dziele.',
			valueCount: (count: number): string =>
				`${count} ${plural(count, { one: 'wartość', few: 'wartości', many: 'wartości' })}`,
			notFoundTitle: 'Nie ma takiego pola',
			notFound: 'Nie ma takiego pola ani wartości. Może zostały usunięte albo połączone z inną.',
			valueKind: (field: string): string => `Wartość pola „${field}”`,
			artworks: 'Dzieła z tą wartością',
			noArtworks: 'Żadne dzieło nie ma jeszcze tej wartości.'
		},
		add: 'Dodaj pole',
		kinds: {
			text: 'Tekst',
			list: 'Lista',
			flag: 'Zaznaczenie'
		},
		kindNotes: {
			text: 'dowolna treść',
			list: 'jedna lub wiele wartości',
			flag: 'pole do zaznaczania'
		},
		oneValue: 'jedna wartość',
		manyValues: 'kilka wartości',
		closedList: 'zamknięta',
		notOnList: (name: string): string =>
			`Nie ma „${name}” na liście. Nowe wartości dodasz w Kartotece.`,
		summary: (parts: string[]): string => parts.join(' · '),
		noValues: 'Nie ma tu jeszcze wartości. Dodaj pierwszą tutaj albo wpisz ją przy dziele.',
		noValuesClosed: 'Nie ma tu jeszcze wartości. Dodaj pierwszą tutaj.',
		addValue: 'Dodaj wartość',
		newValueTitle: (field: string): string => `Nowa wartość pola „${field}”`,
		added: (name: string): string => `Dodano wartość „${name}”.`,
		valueExists: (name: string): string => `Masz już wartość „${name}”.`,
		values: 'Wartości',
		search: (name: string): string => `Szukaj w polu „${name}”`,
		ticked: 'Tak',
		form: {
			newTitle: 'Nowe pole',
			editTitle: (name: string): string => `Edytuj pole „${name}”`,
			description: 'Opis (opcjonalnie)',
			descriptionHint:
				'Wyjaśnienie, które może w przyszłości pomóc zdecydować, co wpisywać w tym polu.',
			kind: 'Rodzaj',
			kindFixed: 'Wybranego rodzaju nie będzie można zmienić po utworzeniu pola.',
			multiple: 'Dzieło może mieć kilka wartości',
			closed: 'Tylko wartości z Kartoteki',
			closedHint:
				'W formularzu dzieła wybierzesz tylko spośród wartości, które już są na liście. Nowe dodasz na stronie pola w Kartotece.',
			limited: 'Tylko dla wybranych typów dzieł',
			types: 'Typy dzieł',
			typesHint: 'Pole pojawi się tylko przy dziełach tych typów.',
			typesRequired: 'Wybierz co najmniej jeden typ dzieł.',
			narrowTitle: 'Część wartości zniknie',
			narrowDescription: (count: number): string =>
				`Pole jest uzupełnione w ${count} ${plural(count, { one: 'dziele, które nie ma', few: 'dziełach, które nie mają', many: 'dziełach, które nie mają' })} żadnego z wybranych typów. Po zapisaniu te wartości zostaną usunięte.`,
			narrowConfirm: 'Usuń wartości i zapisz',
			creating: 'Dodawanie…',
			errorTitle: 'Nie udało się zapisać pola'
		},
		deleteConfirm: {
			title: (name: string): string => `Usunąć pole „${name}”?`,
			description: (count: number): string =>
				count === 0
					? 'Pole zniknie z formularza. Usunięcia nie będzie można cofnąć.'
					: `Pole zniknie z formularza i z ${count} ${plural(count, { one: 'dzieła', few: 'dzieł', many: 'dzieł' })}, ${plural(count, { one: 'które ma', few: 'które mają', many: 'które mają' })} je uzupełnione. Usunięcia nie będzie można cofnąć.`,
			confirm: 'Usuń pole'
		},
		value: {
			description: (field: string, count: string): string => `${field} · ${count}`,
			mergeHint: (name: string, count: string): string =>
				`Masz już „${name}” (${count}). Zapisz, a połączę je w jeden.`,
			kind: 'wartości',
			errorTitle: 'Nie udało się zapisać wartości',
			deleteTitle: (name: string): string => `Usunąć wartość „${name}”?`,
			deleteDescription: (field: string): string =>
				`Żadne dzieło jej nie używa, więc zniknie z listy pola „${field}”.`,
			deleteBlocked: (count: string): string =>
				`Ta wartość ma jeszcze ${count}, więc nie da się jej usunąć. Możesz ją połączyć z inną: w edycji zmień jej nazwę na nazwę tamtej.`
		},
		errorTitle: 'Nie udało się zmienić pola',
		loadErrorTitle: 'Nie udało się wczytać własnych pól',
		created: (name: string): string => `Dodano pole „${name}”.`,
		saved: (name: string): string => `Zapisano „${name}”.`,
		deleted: (name: string): string => `Usunięto pole „${name}”.`,
		errors: {
			nameRequired: 'Wpisz nazwę.',
			builtInName: (name: string): string =>
				`Dzieło ma już wbudowane pole „${name}”. Wybierz inną nazwę.`,
			ownName: (name: string): string => `Masz już pole „${name}”.`
		}
	},
	mentions: {
		heading: 'Wspominasz o tym w notatkach',
		artwork: 'Dzieło',
		visit: 'Wizyta'
	},
	feedback: {
		title: 'Zgłoś uwagę',
		description: 'Coś nie działa albo brakuje Ci jakiejś funkcji? Daj znać.',
		kind: 'Co zgłaszasz?',
		bug: 'Błąd',
		idea: 'Pomysł',
		titleLabel: 'Tytuł',
		titleHint: 'Jedno zdanie o tym, czego dotyczy zgłoszenie.',
		descriptionLabel: 'Opis',
		descriptionHint: 'Co się stało albo jak miałoby to działać? Nieobowiązkowe.',
		send: 'Wyślij',
		sent: 'Zgłoszenie wysłane.',
		errorTitle: 'Nie udało się wysłać zgłoszenia',
		errors: {
			kindRequired: 'Wybierz, czy to błąd, czy pomysł.',
			titleRequired: 'Wpisz tytuł zgłoszenia.',
			invalid: 'Zgłoszenie jest niepoprawne. Sprawdź tytuł i opis.'
		}
	},
	backroom: {
		flag: 'Do poprawki',
		dialogTitle: 'Co poprawić?',
		dialogDescription: 'Wybierz, co jest nie tak. Wrócisz do tego na Zapleczu.',
		groups: {
			artwork: (title: string): string => `Dzieło „${title}”`,
			term: (name: string): string => `Pojęcie „${name}”`,
			symbol: (name: string): string => `Symbol „${name}”`,
			event: (name: string): string => `Wydarzenie „${name}”`
		},
		reasons: {
			image: 'Obraz jest nieostry albo zły',
			pin: 'Pinezka wskazuje złe miejsce albo zły detal',
			data: 'Coś się nie zgadza w danych',
			note: 'Notatka jest niejasna albo błędna',
			hidden: 'Odpowiedź widać w pytaniu',
			definition: 'Definicja jest niejasna albo błędna',
			meaning: 'Znaczenie jest źle opisane',
			answers: 'Pasuje więcej niż jedna odpowiedź',
			date: 'Data jest błędna',
			other: 'Coś innego'
		},
		pinChoice: 'Która pinezka?',
		commentLabel: 'Komentarz',
		commentHint: 'Kilka słów, które pomogą Ci to poprawić. Nieobowiązkowe.',
		commentRequired: 'Napisz w komentarzu, co jest nie tak.',
		confirm: 'Oznacz',
		marked: 'Oznaczone',
		markedCount: (count: number): string => `Do poprawki, oznaczone: ${count}`,
		saveChanges: 'Zapisz zmiany',
		withdraw: 'Wycofaj flagę',
		withdrawn: 'Wycofano flagę z Zaplecza.',
		skipQuestion: 'Pomiń to pytanie i wstrzymaj je do poprawki',
		holdQuestion: 'Wstrzymaj w powtórkach do poprawki',
		holdHint: 'Wróci do powtórek, gdy poprawisz to na Zapleczu.',
		skipped: 'Pominięto pytanie. Wróci po poprawce na Zapleczu.',
		held: 'wstrzymane w powtórkach',
		confirming: 'Oznaczanie…',
		flagged: 'Odłożono na Zaplecze.',
		changed: 'Zmieniono flagę na Zapleczu.',
		errorTitle: 'Nie udało się odłożyć na Zaplecze',
		errors: {
			gone: 'Tego już nie ma w atelier.',
			invalid: 'Flaga jest niepoprawna. Sprawdź powód i komentarz.'
		},
		title: 'Zaplecze',
		lead: 'Na Zapleczu gromadzą się dzieła i kartki ze Słowniczka, które wymagają poprawki – zarówno te oflagowane przez Ciebie, jak i te z brakami w informacjach. Możesz tutaj zająć się ich porządkowaniem i uzupełnianiem.',
		menuCount: (count: number): string => `${count} do poprawki`,
		tabs: { flags: 'Twoje flagi', missing: 'Braki danych' },
		count: (count: number): string =>
			`${count} ${plural(count, { one: 'pozycja', few: 'pozycje', many: 'pozycji' })}`,
		search: 'Szukaj po tytule',
		noResults: (query: string): string =>
			`Nic nie pasuje do „${query}”. Sprawdź pisownię albo wpisz krótszy fragment tytułu.`,
		fixAll: 'Poprawiaj po kolei',
		fix: 'Popraw',
		markFixed: 'Oznacz jako poprawione',
		markFixedOf: (name: string): string => `Oznacz jako poprawione: ${name}`,
		markedFixed: 'Oznaczono jako poprawione.',
		undo: 'Cofnij',
		fixErrorTitle: 'Nie udało się zmienić flagi',
		imageNumber: (number: number): string => `obraz ${number}`,
		origins: {
			question: (question: string): string => `z pytania „${question}”`,
			note: (record: string): string => `w notatce do ${record}`,
			artwork: 'z widoku dzieła',
			term: 'z widoku pojęcia',
			symbol: 'z widoku symbolu'
		},
		missing: {
			style: 'brak stylu',
			year: 'brak roku',
			image: 'brak obrazu',
			definition: 'brak definicji'
		},
		brokenImage: (number?: number) =>
			number === undefined ? 'obraz nie działa' : `obraz ${number} nie działa`,
		emptyFlagsTitle: 'Nic do poprawki',
		emptyFlags: 'Gdy coś w pytaniu albo w dziele się nie zgadza, oznacz to flagą. Trafi tutaj.',
		emptyMissingTitle: 'Niczego nie brakuje',
		emptyMissing: 'Wszystkie dzieła mają styl, rok i działający obraz, a pojęcia definicje.',
		loadErrorTitle: 'Nie udało się wczytać Zaplecza',
		progress: (position: number, total: number): string => `${position} z ${total}`,
		skip: 'Pomiń',
		finish: 'Zakończ',
		saveNext: 'Zapisz i popraw kolejne',
		note: (reason: string, comment?: string): string =>
			comment ? `${reason}: „${comment}”` : reason,
		done: (count: number): string => `To już wszystko. Poprawione pozycje: ${count}.`
	},
	pins: {
		switchLabel: (count: number): string => `Pinezki (${count})`,
		editHint: 'Wskaż miejsce na obrazie, żeby dodać pinezkę',
		imagePins: (count: number): string => `Jego pinezki (${count}) usuną się po zapisaniu.`,
		placeHere: 'Dodaj pinezkę w tym miejscu',
		marker: (number: number, name?: string, view = false): string =>
			`${name ? `Pinezka ${number}: ${name}` : `Pinezka ${number}`}${view ? ', widok lupy' : ''}`,
		view: (level?: string): string => (level ? `Widok lupy (${level})` : 'Widok lupy'),
		removeView: 'Usuń widok',
		newTitle: 'Nowa pinezka',
		title: 'Pinezka',
		term: 'Pojęcie lub postać ze Słowniczka',
		termPlaceholder: 'Szukaj pojęcia lub postaci',
		createTerm: (name: string): string => `Dodaj pojęcie „${name}”`,
		createFigure: (name: string): string => `Dodaj postać „${name}”`,
		symbol: 'Symbol z atlasu',
		symbolMeaning: 'Znaczenie na tym dziele',
		text: 'Opis',
		loadFailed: 'Nie udało się wczytać pinezek.',
		errorTitle: 'Nie udało się zapisać pinezki',
		deleteErrorTitle: 'Nie udało się usunąć pinezki',
		errors: {
			empty: 'Wybierz pojęcie lub symbol albo wpisz opis.',
			tooLong: (limit: number): string => `Opis może mieć najwyżej ${limit} znaków.`,
			tooMany: (limit: number): string => `Na jednym obrazie zmieści się ${limit} pinezek.`,
			notFound: 'Nie znaleziono tej pinezki. Odśwież stronę i spróbuj jeszcze raz.'
		}
	},
	glossary: {
		letters: 'Litery',
		title: 'Słowniczek',
		count: (count: number): string =>
			`${count} ${plural(count, { one: 'pojęcie', few: 'pojęcia', many: 'pojęć' })}`,
		lead: 'Postaci ważne dla sztuki, pojęcia które warto znać by lepiej ją rozumieć, a także Twój własny atlas symboli powracających w wielu różnych dziełach i epokach.',
		tabsLabel: 'Słowniczek',
		tabs: {
			terms: 'Pojęcia',
			figures: 'Postaci',
			symbols: 'Symbole'
		},
		back: 'Słowniczek',
		add: 'Dodaj pojęcie',
		emptyTitle: 'Słowniczek jest jeszcze pusty',
		empty:
			'Gdy trafisz na słowo, którego chcesz się nauczyć, zapisz je tutaj razem z definicją. Definicję możesz wpisać samodzielnie albo uzupełnić z Wikipedii. Kiedy to słowo pojawi się w notatkach przy dziełach, zobaczysz tam jego definicję.',
		addFirst: 'Dodaj pierwsze pojęcie',
		search: 'Szukaj pojęcia',
		noResults: (query: string): string =>
			`Nic nie pasuje do „${query}”. Sprawdź pisownię albo wpisz krótszy fragment.`,
		categories: 'Kategorie',
		sortLabel: 'Sortuj',
		sorts: {
			name: 'Alfabetycznie',
			recent: 'Ostatnio dodane'
		},
		loadErrorTitle: 'Nie udało się wczytać słowniczka',
		categoryNames: {
			architecture: 'Architektura',
			painting: 'Malarstwo',
			sculpture: 'Rzeźba',
			technique: 'Technika i materiał',
			iconography: 'Ikonografia',
			general: 'Pojęcie ogólne',
			ruler: 'Władca',
			patron: 'Fundator i mecenas',
			artist: 'Artysta',
			scholar: 'Uczony i badacz',
			sacred: 'Postać biblijna i święty',
			myth: 'Bóstwo i postać mitu'
		},
		noCategory: 'Bez kategorii',
		kindNames: {
			term: 'Pojęcie',
			figure: 'Postać'
		},
		figures: {
			count: (count: number): string =>
				`${count} ${plural(count, { one: 'postać', few: 'postaci', many: 'postaci' })}`,
			add: 'Dodaj postać',
			search: 'Szukaj postaci',
			emptyTitle: 'Nie masz jeszcze żadnej postaci',
			empty:
				'Zapisuj tu ludzi, bogów i świętych, których spotykasz w historii sztuki. Gdy pojawią się w notatce, zobaczysz, kim byli.',
			addFirst: 'Dodaj pierwszą postać'
		},
		card: {
			source: 'Na podstawie Wikipedii, CC BY-SA 4.0',
			open: 'Otwórz w Słowniczku',
			loading: 'Wczytuję definicję…',
			failed: 'Nie udało się wczytać definicji. Spróbuj otworzyć ją jeszcze raz.',
			deleted: 'Tego hasła nie ma już w Słowniczku.'
		},
		view: {
			also: (forms: string): string => `też: ${forms}`,
			noDefinition: 'Nie dodano jeszcze definicji.',
			mentionsHeading: 'Pojawia się w notatkach',
			onArtworks: 'Na dziełach',
			fragments: 'Detale',
			fragmentsBack: 'Przewiń detale wstecz',
			fragmentsForward: 'Przewiń detale dalej',
			notFoundTitle: 'Nie ma takiego pojęcia',
			notFound: 'Nie ma takiego pojęcia w słowniczku. Może zostało usunięte.',
			loadErrorTitle: 'Nie udało się wczytać tego pojęcia',
			saved: (name: string): string => `Zapisano „${name}”.`,
			deleted: (name: string): string => `Usunięto „${name}”.`
		},
		deleteConfirm: {
			title: (name: string): string => `Usunąć „${name}” ze słowniczka?`,
			description:
				'Definicji tego słowa nie będzie się dało podejrzeć w notatkach. Tej akcji nie będzie można cofnąć.'
		},
		form: {
			newTitle: 'Nowe pojęcie',
			editTitle: 'Edycja pojęcia',
			newFigureTitle: 'Nowa postać',
			editFigureTitle: 'Edycja postaci',
			nameTaken: (name: string, figure = false): string =>
				`Masz już w Słowniczku ${figure ? 'postać' : 'pojęcie'} „${name}”.`,
			category: 'Kategoria',
			definition: 'Definicja',
			definitionPending: 'Wpisz nazwę, aby spróbować wyszukać definicję w Wikipedii.',
			definitionSearching: 'Wyszukiwanie w Wikipedii…',
			definitionNone: 'Wikipedia nie zna tego słowa. Napisz definicję własnymi słowami.',
			definitionFailed:
				'Nie udało się połączyć z Wikipedią. Możesz napisać definicję własnymi słowami albo spróbować jeszcze raz.',
			searchAgain: 'Szukaj jeszcze raz',
			searchDefinition: 'Szukaj w Wikipedii',
			definitionManual: 'Napisz definicję własnymi słowami albo poszukaj jej w Wikipedii.',
			pickArticle: 'Wybierz inny artykuł',
			removeSource: 'Usuń źródło',
			sortByOther: 'Sortuj inaczej niż po nazwie',
			sortName: 'Sortuj jako',
			sortNameHint: 'Według tej wartości pojęcie trafi pod właściwą literę.',
			synonyms: 'Synonimy',
			synonymsHint: 'Inne nazwy tego pojęcia będą używane przy wyszukiwaniu wystąpień w notatkach.',
			synonymsFull: 'Możesz dodać najwyżej 3 synonimy.',
			forms: 'Odmiana',
			formsCount: (count: number): string =>
				`${count} ${plural(count, { one: 'forma', few: 'formy', many: 'form' })}`,
			showForms: 'Pokaż formy',
			hideForms: 'Zwiń',
			formsSearching: 'Wyszukiwanie odmiany w Wikisłowniku…',
			synonymFormsSearching: (word: string): string =>
				`Wyszukiwanie odmiany „${word}” w Wikisłowniku…`,
			synonymFormsNone: (word: string): string =>
				`Nie udało się odszukać „${word}” w słowniku. Możesz dopisać formy samodzielnie.`,
			formsSkipped: 'Odmianę tego pojęcia musisz dopisać samodzielnie.',
			formsNone:
				'Nie udało się odszukać tego hasła w słowniku. Możesz dopisać jego formy samodzielnie.',
			formsFailed:
				'Nie udało się połączyć z Wikisłownikiem. Spróbuj jeszcze raz albo dopisz formy samodzielnie.',
			formsFetch: 'Pobierz z Wikisłownika',
			formsRefetch: 'Pobierz ponownie',
			formsHint:
				'Formy nie pokazują się pod nazwą. Dzięki nim pojęcie znajdzie się w notatkach także odmienione.',
			authorWarningSuffix:
				' jest już w Kartotece jako autor. Możesz dodać tę osobę także tutaj albo opisać na stronie autora.',
			errorTitle: 'Nie udało się zapisać pojęcia',
			figureErrorTitle: 'Nie udało się zapisać postaci',
			figure: {
				definition: 'Notka biograficzna',
				definitionPending: 'Wpisz nazwę, aby spróbować wyszukać notkę biograficzną w Wikipedii.',
				definitionNone: 'Wikipedia nie zna tej postaci. Napisz notkę własnymi słowami.',
				definitionFailed:
					'Nie udało się połączyć z Wikipedią. Możesz napisać notkę własnymi słowami albo spróbować jeszcze raz.',
				definitionManual: 'Napisz notkę własnymi słowami albo poszukaj jej w Wikipedii.',
				synonyms: 'Znana również jako',
				synonymsHint:
					'Inne nazwy tej postaci będą używane przy wyszukiwaniu wystąpień w notatkach.',
				synonymsFull: 'Możesz dodać najwyżej 3 nazwy.',
				formsSkipped: 'Odmianę nazwy tej postaci musisz dopisać samodzielnie.',
				formsNone:
					'Nie udało się odszukać tej nazwy w słowniku. Możesz dopisać jej formy samodzielnie.',
				formsHint:
					'Formy nie pokazują się pod nazwą. Dzięki nim postać znajdzie się w notatkach także w odmienionej nazwie.',
				sortNameHint: 'Według tej wartości postać trafi pod właściwą literę.'
			}
		},
		quick: {
			add: 'Dodaj pojęcie',
			addFigure: 'Dodaj postać',
			errorTitle: 'Nie udało się dodać pojęcia',
			figureErrorTitle: 'Nie udało się dodać postaci'
		},
		articles: {
			title: 'Który to artykuł?',
			description: (name: string, category: string | null): string =>
				`Wyniki z Wikipedii dla „${name}”${category ? ` w kategorii ${category}` : ''}. Wybierz ten, o który ci chodzi.`,
			listLabel: 'Artykuły z Wikipedii',
			searching: 'Wyszukiwanie w Wikipedii…',
			use: 'Użyj tego artykułu'
		},
		replaceConfirm: {
			title: 'Zastąpić Twoją definicję?',
			description: 'Definicja ma już Twoje zmiany. Tekst z nowego artykułu je zastąpi.',
			keep: 'Zostaw moją'
		},
		errors: {
			notFound: 'Nie ma takiego pojęcia w słowniczku. Może zostało usunięte.',
			invalid: 'Nie udało się zapisać pojęcia. Sprawdź nazwę i definicję.'
		}
	},
	symbols: {
		count: (count: number): string =>
			`${count} ${plural(count, { one: 'symbol', few: 'symbole', many: 'symboli' })}`,
		add: 'Dodaj symbol',
		emptyTitle: 'Atlas symboli jest jeszcze pusty',
		empty:
			'Gdy zauważysz motyw, który wraca na wielu dziełach, zapisz go tutaj razem z jego znaczeniami. Potem wskaż go w pinezce na dziele, a jego detale zbiorą się na stronie symbolu.',
		addFirst: 'Dodaj pierwszy symbol',
		search: 'Szukaj symbolu',
		noResults: (query: string): string =>
			`Nic nie pasuje do „${query}”. Sprawdź pisownię albo wpisz krótszy fragment.`,
		sortLabel: 'Sortuj',
		sorts: {
			name: 'Alfabetycznie',
			recent: 'Ostatnio dodane',
			details: 'Najwięcej detali'
		},
		details: (count: number): string =>
			`${count} ${plural(count, { one: 'detal', few: 'detale', many: 'detali' })}`,
		meanings: (count: number): string =>
			`${count} ${plural(count, { one: 'znaczenie', few: 'znaczenia', many: 'znaczeń' })}`,
		loadErrorTitle: 'Nie udało się wczytać atlasu symboli',
		contextKinds: {
			author: 'autor',
			period: 'okres',
			style: 'styl',
			material: 'materiał',
			location: 'miejsce',
			era: 'epoka',
			artwork: 'dzieło',
			person: 'postać'
		},
		attributes: 'Atrybuty postaci',
		pin: {
			create: (name: string): string => `Dodaj symbol „${name}”`,
			createMeaning: (text: string): string => `Dodaj znaczenie „${text}”`,
			meaningPlaceholder: 'Szukaj albo wpisz znaczenie',
			newMeaningNote: 'Znaczenie zapisze się też w atlasie przy tym symbolu.'
		},
		quick: {
			title: 'Nowy symbol',
			meaning: 'Znaczenie',
			meaningHint: 'Możesz zostawić puste i dopisać później.',
			add: 'Dodaj symbol',
			errorTitle: 'Nie udało się dodać symbolu'
		},
		meaningDialog: {
			newTitle: 'Nowe znaczenie',
			editTitle: 'Edytuj znaczenie',
			remove: 'Usuń znaczenie',
			removeTitle: (text: string): string => `Usunąć znaczenie „${text}”?`,
			removeDescription:
				'Pinezki, które je wskazywały, zostaną przy symbolu bez wskazanego znaczenia.',
			saved: 'Zapisano znaczenie.',
			removed: 'Usunięto znaczenie.',
			add: 'Dodaj znaczenie',
			noMeanings: 'Ten symbol nie ma jeszcze znaczeń.',
			actions: (text: string): string => `Działania znaczenia „${text}”`,
			edit: 'Edytuj znaczenie',
			moveUp: (text: string): string => `Przesuń „${text}” wyżej`,
			moveDown: (text: string): string => `Przesuń „${text}” niżej`,
			assign: 'Przypisz detale',
			assignTitle: (text: string): string => `Detale znaczenia „${text}”`,
			assignHint:
				'Zaznacz detale, które mają to znaczenie. Odznaczone zostaną bez wskazanego znaczenia.',
			assigned: 'Zapisano detale znaczenia.',
			noPins: 'Ten symbol nie ma jeszcze detali na dziełach.'
		},
		card: {
			open: 'Otwórz w atlasie symboli',
			deleted: 'Tego symbolu nie ma już w atlasie.'
		},
		view: {
			overline: 'Symbol',
			general: 'znaczenie ogólne',
			context: 'Kontekst',
			reorder: 'Zmień kolejność',
			reorderDone: 'Gotowe',
			noDetails: 'Żaden detal nie ma jeszcze tego znaczenia.',
			mainDetailSaved: 'Zapisano główny detal.',
			mainDetailCleared: 'Usunięto główny detal. Okładką będzie najnowszy detal z wycinkiem.',
			setMainDetail: 'Ustaw jako główny',
			unsetMainDetail: 'Główny detal. Kliknij, żeby go odznaczyć',
			detailsBack: 'Przewiń detale wstecz',
			detailsForward: 'Przewiń detale dalej',
			withoutMeaning: 'Bez wskazanego znaczenia',
			axis: 'Przez wieki',
			axisLabel: 'Detale tego symbolu na osi lat powstania dzieł',
			notFoundTitle: 'Nie ma takiego symbolu',
			notFound: 'Nie ma takiego symbolu w atlasie. Może został usunięty.',
			loadErrorTitle: 'Nie udało się wczytać tego symbolu',
			saved: (name: string): string => `Zapisano „${name}”.`,
			deleted: (name: string): string => `Usunięto „${name}”.`
		},
		deleteConfirm: {
			title: (name: string): string => `Usunąć „${name}” z atlasu symboli?`,
			description:
				'Pinezki na dziełach zostaną, ale nie będą już wskazywać tego symbolu. Tej akcji nie będzie można cofnąć.'
		},
		form: {
			newTitle: 'Nowy symbol',
			editTitle: 'Edycja symbolu',
			nameTaken: (name: string): string => `Masz już w atlasie symbol „${name}”.`,
			description: 'Opis',
			meaning: 'Co oznacza?',
			meaningRequired: 'Wpisz, co oznacza ten symbol, albo usuń to znaczenie.',
			context: 'W jakim kontekście?',
			contextHint:
				'Wybierz wartość z Kartoteki, postać ze Słowniczka, lub wpisz własny opis. Puste pole będzie traktowane jako znaczenie ogólne.',
			addContext: 'Dodaj kontekst',
			errorTitle: 'Nie udało się zapisać symbolu'
		},
		errors: {
			notFound: 'Nie ma takiego symbolu w atlasie. Może został usunięty.',
			invalid: 'Nie udało się zapisać symbolu. Sprawdź nazwę i znaczenia.'
		}
	},
	career: {
		title: 'Ekspozycja',
		lead: 'Sale z eksponatami, które udało Ci się zgromadzić, rozwijając swoje atelier. Każdy eksponat pokazuje Twoje postępy w innej dziedzinie nauki i kolekcjonowania. Niektóre są ukryte i odsłonią się dopiero wtedy, gdy spełnisz warunek ukryty w zagadce.',
		loadErrorTitle: 'Nie udało się wczytać Ekspozycji',
		tier: (tier: string, total: string): string => `Poziom ${tier} z ${total}`,
		new: 'Nowe',
		tierDate: (tier: string, date: string): string => `Poziom ${tier} · ${date}`,
		hiddenName: 'Ukryty eksponat',
		roomNumber: (number: string): string => `Sala ${number}`,
		roomFinished: (finished: number, total: number): string => `Ukończone: ${finished} z ${total}`,
		roomEmpty: 'Wszystkie eksponaty tej sali są teraz schowane.',
		showFinished: 'Pokaż ukończone',
		showLocked: 'Pokaż nieodblokowane',
		rooms: {
			main_hall: 'Sala główna',
			era_enfilade: 'Amfilada epok',
			reading_room: 'Czytelnia',
			scriptorium: 'Skryptorium',
			map_room: 'Sala map',
			pavilion: 'Pawilon',
			crypt: 'Krypta'
		},
		newRank: 'nowy stopień',
		newCuriosity: 'nowa ciekawostka',
		source: 'Źródło',
		ranks: {
			masculine: [
				'Zwiedzający',
				'Bywalec',
				'Miłośnik sztuki',
				'Kolekcjoner',
				'Znawca',
				'Asystent muzealny',
				'Adiunkt',
				'Kustosz',
				'Starszy kustosz',
				'Główny kurator',
				'Wicedyrektor',
				'Dyrektor muzeum'
			],
			feminine: [
				'Zwiedzająca',
				'Bywalczyni',
				'Miłośniczka sztuki',
				'Kolekcjonerka',
				'Znawczyni',
				'Asystentka muzealna',
				'Adiunktka',
				'Kustoszka',
				'Starsza kustoszka',
				'Główna kuratorka',
				'Wicedyrektorka',
				'Dyrektorka muzeum'
			]
		},
		rankLabel: (rank: string, points: number): string => `Stopień: ${rank}, ${pointCount(points)}`,
		rankProgress: (points: number, next: number): string => `${points} z ${pointCount(next)}`,
		rankTop: (points: number): string => `${pointCount(points)} · najwyższy stopień`,
		about: 'O eksponacie',
		aboutOf: (exhibit: string): string => `O eksponacie: ${exhibit}`,
		tierOf: (tier: string, exhibit: string): string => `Poziom ${tier}: ${exhibit}`,
		rankTip: (points: number, next: string, missing: number): string =>
			`${pointCount(points)} · do stopnia ${next} brakuje ${missing}`,
		roundTier: 'Nowy eksponat na Ekspozycji:',
		roundTierName: (exhibit: string, tier: string): string => `${exhibit} · ${tier}`,
		roundRank: 'Nowy stopień:',
		credits: 'Ryciny',
		recoloured: 'kolory zmienione',
		exhibits: {
			collection: {
				count: counter('dzieł w atelier')
			},
			eras: {
				count: counter('epok w Twoich dziełach')
			},
			prehistory: {
				count: counter('dzieł z prehistorii')
			},
			antiquity: {
				count: counter('dzieł ze starożytności')
			},
			middle_ages: {
				count: counter('dzieł ze średniowiecza')
			},
			early_modern: {
				count: counter('dzieł z nowożytności')
			},
			modern: {
				count: counter('dzieł z nowoczesności')
			},
			contemporary: {
				count: counter('dzieł ze współczesności')
			},
			memory: {
				count: counter('dzieł utrwalonych w pamięci')
			},
			bullseye: {
				count: counter('perfekcyjnych datowań dzieł')
			},
			regular: {
				count: counter('dni w najdłuższej serii powtórek')
			},
			back_from_storage: {
				hint: 'Zdarza się, że dzieło wypada z pamięci, a potem do niej wraca.',
				awarded: 'Za dzieło zapomniane i utrwalone na nowo.'
			},
			chronicle: {
				count: counter('odwiedzonych miejsc')
			},
			grand_tour: {
				count: counter('odwiedzonych krajów')
			},
			seen_live: {
				count: counter('dzieł zobaczonych na żywo')
			},
			timeline: {
				count: counter('wydarzeń w Kalendarium')
			},
			glossary: {
				count: counter('pojęć w Słowniczku')
			},
			laurel_skull: {
				count: counter('symboli wskazanych na dziełach')
			},
			own_eye: {
				count: counter('dodanych przez Ciebie zdjęć')
			},
			crystal_palace: {
				count: counter('wystaw z co najmniej 5 dziełami')
			},
			lenoir_chapel: {
				hint: 'Dobra opowieść nie pomija żadnego rozdziału.',
				awarded: 'Za wystawę z dziełami wszystkich sześciu epok.'
			},
			kircher_ark: {
				hint: 'Mają rozmach, kuratorzy.',
				awarded: 'Za wystawę ze wszystkimi rodzajami bloków.'
			},
			night_watch: {
				hint: 'Niektórzy uczą się wtedy, gdy muzea są od dawna zamknięte.',
				awarded: 'Za powtórkę między północą a czwartą rano.'
			},
			marathon: {
				hint: 'Bogowie przyglądają się tym, którzy nie wiedzą, kiedy przestać.',
				awarded: 'Za tysiąc dzieł w powtórkach swobodnych jednego dnia.'
			},
			mouth_of_truth: {
				hint: 'Lew nie gryzie tych, którzy mają coś do powiedzenia.',
				awarded: 'Za pierwszy zgłoszony pomysł.'
			},
			pinacotheca: {
				hint: 'Motyle nie odlecą, jeśli tylko dobrze je przyszpilić.',
				awarded: 'Za komplet pinezek na jednym obrazie.'
			},
			vasari_lives: {
				count: counter('autorów z co najmniej 10 dziełami')
			},
			boncompagni_academy: {
				count: counter('typów dzieł w atelier')
			},
			vault_cobweb: {
				count: counter('powiązań między dziełami i autorami')
			},
			van_eyck_easel: {
				hint: 'Każdy mistrz był kiedyś czyimś uczniem.',
				awarded: 'Za mistrza, jego ucznia i ucznia jego ucznia w atelier.'
			},
			hortus_cliffortianus: {
				count: counter('opisanych wartości w Kartotece')
			},
			trevi_fountain: {
				hint: 'Prawdziwy wielbiciel zawsze wraca do źródła.',
				awarded: 'Za dzieło zobaczone na żywo dwa razy, w odstępie co najmniej 30 dni.'
			},
			seven_league_boots: {
				hint: 'Olbrzymowi wystarczy jeden krok, sprytnemu – jeden dzień.',
				awarded: 'Za trzy muzea odwiedzone jednego dnia.'
			},
			pilgrim_shell: {
				hint: 'Marzenie, które ma adres, łatwiej spełnić.',
				awarded: 'Za dzieło zobaczone na żywo po tym, jak trafiło na listę do zobaczenia.'
			},
			figure_alphabet: {
				hint: 'Sztukę warto zgłębiać od A do Z.',
				awarded: 'Za pojęcia w Słowniczku na każdą literę alfabetu.'
			},
			pelican_serpent: {
				hint: 'Jak gołąb niosący gałązkę oliwną.',
				awarded: 'Za dwa różne symbole o tym samym znaczeniu, wskazane na dwóch dziełach.'
			},
			candle_moths: {
				hint: 'Po zmroku światło przyciąga najmocniej.',
				awarded: 'Za zapalenie światła w środku nocy.'
			},
			amateur_magnifier: {
				hint: 'Kto patrzy z bliska, nie patrzy na zegarek.',
				awarded: 'Za godzinę spędzoną z jednym dziełem.'
			},
			giotto_fly: {
				hint: 'Kolekcja taka, że mucha nie siada. Zazwyczaj.',
				awarded: 'Za muchę, która jednak usiadła.'
			},
			covenant_tablets: {
				hint: 'Ignorantia iuris nocet, lectio certa prodest.',
				awarded: 'Za przeczytanie tego, co wszyscy tylko akceptują.'
			}
		}
	},
	map: {
		title: 'Mapa',
		lead: 'Miasta, w których są Twoje dzieła. Zobacz, co już udało Ci się zobaczyć na żywo, a co jeszcze przed Tobą.',
		back: 'Atelier',
		wallLink: 'Mapa dzieł',
		zoomIn: 'Przybliż',
		zoomOut: 'Oddal',
		group: (cities: string[], artworks: number): string =>
			`${cities.join(', ')}, ${workCount(artworks)}. Pokaż miasta osobno`,
		zoomGroup: (cities: string[], artworks: number): string =>
			`${cities.join(', ')}, ${workCount(artworks)}. Przybliż miasta`,
		filtersLabel: 'Które dzieła pokazać',
		filters: {
			all: 'Wszystkie',
			wantToSee: 'Chcę zobaczyć',
			seen: 'Widziane na żywo'
		},
		emptyTitle: 'Mapa zapełni się wraz z miejscami',
		empty: 'Gdy miejsce przy dziele dostanie miasto albo własne położenie, zobaczysz je na mapie.',
		loadError: 'Nie udało się wczytać mapy. Sprawdź internet i spróbuj jeszcze raz.',
		saveFailed: 'Nie udało się zapisać położenia. Spróbuj jeszcze raz.',
		city: {
			summary: (places: number, artworks: number, seen: number): string =>
				[
					`${places} ${plural(places, { one: 'miejsce', few: 'miejsca', many: 'miejsc' })}`,
					' · ',
					workCount(artworks),
					seen > 0
						? `, ${seen} ${plural(seen, { one: 'widziane', few: 'widziane', many: 'widzianych' })} na żywo`
						: ''
				].join(''),
			seen: 'Widziane na żywo',
			showOnWall: 'Pokaż na ścianie',
			showInCardIndex: 'Pokaż w Kartotece',
			close: 'Zamknij panel miasta',
			artworks: workCount
		},
		suggestions: {
			title: 'Czy chodzi o jedno z tych?',
			searching: 'Szukanie podpowiedzi…',
			none: 'Nie udało się znaleźć tego miejsca. Kliknij na mapie, gdzie jest.',
			failed: 'Nie udało się pobrać podpowiedzi. Możesz kliknąć na mapie albo spróbować później.'
		},
		position: {
			title: 'Położenie',
			empty: 'To miejsce nie ma jeszcze położenia.',
			remove: 'Usuń położenie'
		}
	},
	statistics: {
		title: 'Statystyki',
		lead: 'Twoja kolekcja w liczbach. Możesz tutaj ocenić, jak rozkłada się w poszczególnych kategoriach, a także poznać ciekawe fakty na temat obecnego stanu atelier.',
		back: 'Atelier',
		wallLink: (count: string): string => `Statystyki, ${count}`,
		loadError: 'Nie udało się wczytać statystyk. Sprawdź internet i spróbuj jeszcze raz.',
		emptyTitle: 'Statystyki pojawią się wraz z pierwszym dziełem',
		empty:
			'Tutaj zobaczysz swoją kolekcję w liczbach: jak rozkłada się na epoki, typy i style, kto jest na pierwszym planie i jak przybywa nabytków.',
		addArtwork: 'Dodaj dzieło',
		holdings: {
			title: 'Stan zbiorów',
			artworks: (count: number): string =>
				plural(count, { one: 'dzieło', few: 'dzieła', many: 'dzieł' }),
			authors: (count: number): string =>
				plural(count, { one: 'autor', few: 'autorów', many: 'autorów' }),
			places: (count: number): string =>
				plural(count, { one: 'miejsce', few: 'miejsca', many: 'miejsc' }),
			seen: (count: number): string =>
				plural(count, {
					one: 'dzieło widziane na żywo',
					few: 'dzieła widziane na żywo',
					many: 'dzieł widzianych na żywo'
				}),
			terms: (count: number): string =>
				plural(count, {
					one: 'hasło w Słowniczku',
					few: 'hasła w Słowniczku',
					many: 'haseł w Słowniczku'
				}),
			events: (count: number): string =>
				plural(count, {
					one: 'wydarzenie w Kalendarium',
					few: 'wydarzenia w Kalendarium',
					many: 'wydarzeń w Kalendarium'
				}),
			visits: (count: number): string =>
				plural(count, {
					one: 'wizyta w Kronice',
					few: 'wizyty w Kronice',
					many: 'wizyt w Kronice'
				}),
			trips: (count: number): string =>
				plural(count, {
					one: 'podróż w Kronice',
					few: 'podróże w Kronice',
					many: 'podróży w Kronice'
				}),
			exhibitions: (count: number): string =>
				plural(count, { one: 'wystawa', few: 'wystawy', many: 'wystaw' })
		},
		composition: {
			title: 'Kompozycja',
			groupBy: 'Grupuj dzieła według',
			secondBy: 'Dodatkowy wymiar grupowania',
			noSecond: 'brak',
			rest: (values: number): string => `pozostałe (${values})`,
			total: 'Razem',
			zero: '·',
			tooEarly: (count: number): string =>
				`Rozkład pojawi się, gdy w atelier znajdzie się przynajmniej 20 dzieł. Obecnie jest ich ${count}.`,
			clipped: (parts: string[]): string =>
				`Tabela pokazuje ${parts.join(' i ')} przypisanych do dzieł.`,
			clippedPart: (shown: number, values: string, all: number): string =>
				`${shown} najczęściej występujących ${values} spośród ${all}`,
			values: {
				eras: 'epok',
				types: 'typów',
				periods: 'okresów',
				styles: 'stylów',
				materials: 'materiałów',
				authors: 'autorów',
				locations: 'miejsc'
			} as Record<string, string>,
			ownValues: (field: string): string => `wartości pola „${field}”`,
			none: {
				style: 'bez stylu',
				material: 'bez materiału',
				location: 'bez miejsca',
				value: 'bez wartości'
			}
		},
		blanks: {
			title: 'Białe plamy',
			lead: 'Dzieła, którym brakuje obrazu, roku, epoki, okresu albo typu.'
		},
		oddities: {
			title: 'Osobliwości',
			oldest: 'Najstarsze dzieło',
			newest: 'Najmłodsze dzieło',
			longestBuilt: 'Powstawało najdłużej',
			longestLived: 'Najdłużej żyjący autor',
			versatile: 'Najbardziej wszechstronny autor',
			materials: 'Najwięcej materiałów u jednego autora',
			pins: 'Najwięcej pinezek',
			visit: 'Najwięcej dzieł z jednej wizyty',
			years: (count: number): string =>
				`${count} ${plural(count, { one: 'rok', few: 'lata', many: 'lat' })}`,
			materialCount: (count: number): string =>
				`${count} ${plural(count, { one: 'materiał', few: 'materiały', many: 'materiałów' })}`,
			pinCount: (count: number): string =>
				`${count} ${plural(count, { one: 'pinezka', few: 'pinezki', many: 'pinezek' })}`,
			artworkCount: (count: number): string => workCount(count),
			list: (items: string[]): string =>
				items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} i ${items.at(-1)}`,
			tiedArtworks: (count: number): string =>
				`i ${count} ${plural(count, { one: 'inne', few: 'inne', many: 'innych' })}`,
			tiedAuthors: (count: number): string =>
				`i ${count} ${plural(count, { one: 'inny', few: 'innych', many: 'innych' })}`,
			tiedVisits: (count: number): string =>
				`i ${count} ${plural(count, { one: 'inna', few: 'inne', many: 'innych' })}`,
			datesLater: 'Rekordy dat pojawią się, gdy co najmniej dwa dzieła będą miały rok powstania.',
			noneYet: 'Rekordy pojawią się, gdy dzieła i autorzy będą mieli więcej szczegółów.'
		},
		memory: {
			title: 'W pamięci',
			quiz: 'Poprawne odpowiedzi w quizach',
			quizShare: (correct: number, all: number): string =>
				`${correct} ${all >= 100 && all < 200 ? 'ze' : 'z'} ${all}`,
			quizLater: (count: number): string =>
				`Odsetek poprawnych odpowiedzi pojawi się po 20 odpowiedziach w quizach. Na razie jest ich ${count}.`,
			mostReviewed: 'Najczęściej w powtórkach',
			forgotten: 'Najczęściej zapominane',
			times: (count: number): string =>
				`${count} ${plural(count, { one: 'raz', few: 'razy', many: 'razy' })}`,
			stable: 'Najmocniej utrwalone: ',
			stableIn: (days: number): string =>
				days === 0
					? ', wróci w powtórkach dziś.'
					: `, wróci w powtórkach za ${days} ${plural(days, { one: 'dzień', few: 'dni', many: 'dni' })}.`,
			noCards: 'Statystyki powtórek pojawią się po pierwszej powtórce.'
		},
		acquisitions: {
			title: 'Nabytki',
			caption: (unit: 'day' | 'week' | 'month', first: string): string =>
				`Dzieła dodane w kolejnych ${{ day: 'dniach', week: 'tygodniach', month: 'miesiącach' }[unit]}, od pierwszego dzieła ${first}.`,
			column: (when: string, count: number): string => `${when}: ${workCount(count)}`,
			weekFrom: (day: string): string => `od ${day}`,
			chart: 'Dzieła dodane w czasie'
		},
		foreground: {
			title: 'Na pierwszym planie',
			tabsLabel: 'Ranking',
			tabs: { authors: 'Autorzy', locations: 'Miejsca', styles: 'Style', materials: 'Materiały' },
			single: (single: number, values: number, kind: string): string =>
				`${single} ${values >= 100 && values < 200 ? 'ze' : 'z'} ${values} ${kind} ma w atelier jedno dzieło.`,
			kinds: { authors: 'autorów', locations: 'miejsc', styles: 'stylów', materials: 'materiałów' },
			tooEarly: {
				authors:
					'Ranking autorów pojawi się, gdy co najmniej trzech autorów będzie miało przypisane przynajmniej dwa dzieła.',
				locations:
					'Ranking miejsc pojawi się, gdy co najmniej trzy miejsca będą miały przypisane przynajmniej dwa dzieła.',
				styles:
					'Ranking stylów pojawi się, gdy co najmniej trzy style będą miały przypisane przynajmniej dwa dzieła.',
				materials:
					'Ranking materiałów pojawi się, gdy co najmniej trzy materiały będą miały przypisane przynajmniej dwa dzieła.'
			}
		}
	},
	chronicle: {
		title: 'Kronika',
		lead: 'Dziennik Twoich wizyt w muzeach i innych spotkań ze sztuką. Możesz tutaj zapisać, gdzie i kiedy udało Ci się zobaczyć dzieła z Twojej kolekcji na żywo.',
		count: (visits: number, trips: number, seen: number): string =>
			[
				visitCount(visits),
				...(trips > 0 ? [tripCount(trips)] : []),
				`${workCount(seen)} na żywo`
			].join(' · '),
		add: 'Dodaj wpis',
		emptyTitle: 'Kronika jest jeszcze pusta',
		empty:
			'Zapisuj tu swoje wizyty w muzeach, galeriach i zabytkach oraz podróże, podczas których zwiedzasz całe miasto. Przy każdym wpisie możesz zaznaczyć dzieła, które udało Ci się zobaczyć na żywo, i dodać notatkę z wrażeniami.',
		addFirst: 'Dodaj pierwszy wpis',
		loadErrorTitle: 'Nie udało się wczytać kroniki',
		search: 'Szukaj miejsca',
		sortLabel: 'Sortuj',
		sorts: {
			newest: 'Od najnowszych',
			oldest: 'Od najstarszych'
		},
		noResults: (query: string): string =>
			`Nic nie pasuje do „${query}”. Sprawdź pisownię albo wpisz krótszy fragment nazwy miejsca.`,
		back: 'Kronika',
		seen: (count: number): string => `${workCount(count)} na żywo`,
		seenCount: (count: number): string =>
			`${plural(count, { one: 'dzieło', few: 'dzieła', many: 'dzieł' })} na żywo`,
		kind: 'Wizyta',
		artworkVisits: (count: number): string => `Widziane na żywo · ${visitCount(count)}`,
		placeVisits: (count: number): string => `Z Twojej kroniki · ${visitCount(count)}`,
		tripCountryDialog: {
			title: 'Czy na pewno zapisać wizytę w tej podróży?',
			description: (
				place: string,
				placeCountry: string,
				trip: string,
				tripCountry: string
			): string =>
				`Miejsce „${place}” leży w kraju: ${placeCountry}, a podróż „${trip}” dotyczy kraju: ${tripCountry}. Jeśli to pomyłka, wybierz inną podróż albo „Poza podróżą”.`,
			back: 'Wróć do formularza',
			confirm: 'Zapisz mimo to'
		},
		inYear: (year: number): string => `${year} roku`,
		saved: (place: string, date: string): string => `Zapisano wizytę: ${place}, ${date}.`,
		view: {
			seenTitle: 'Widziane na żywo',
			noArtworks: 'Do tej wizyty nie ma jeszcze dzieł. Kliknij „Edytuj”, żeby je zaznaczyć.',
			deleted: (date: string): string => `Usunięto wizytę z ${date}.`,
			notFoundTitle: 'Nie ma takiej wizyty',
			loadErrorTitle: 'Nie udało się wczytać wizyty'
		},
		deleteConfirm: {
			title: (date: string): string => `Usunąć wizytę z ${date}?`,
			description: 'Zniknie wizyta i jej notatka. Dzieła zostaną w kolekcji.'
		},
		form: {
			newTitle: 'Nowy wpis w kronice',
			kind: 'Rodzaj wpisu',
			visitTile: 'Pojedyncza wizyta w muzeum, galerii lub zabytku',
			tripTile: 'Pobyt w mieście połączony ze zwiedzaniem',
			trip: 'Część podróży',
			tripHint: 'Wizyta w dniach podróży w tym samym mieście jest wybierana automatycznie.',
			tripOutside:
				'Ta wizyta wypada poza datami wybranej podróży. Wybierz inną podróż albo „Poza podróżą”, jeśli już do niej nie należy.',
			noTrip: 'Poza podróżą',
			editTitle: 'Edycja wizyty',
			place: 'Miejsce',
			placeHint: 'Muzeum, galeria albo kościół. Dzieła, które tam są, będą od razu zaznaczone.',
			placeRequired: 'Wybierz, gdzie była wizyta.',
			date: 'Data',
			dateHint: 'Możesz wpisać datę przybliżoną, dokładny dzień i miesiąc są opcjonalne.',
			day: 'Dzień',
			month: 'Miesiąc',
			year: 'Rok',
			yearRequired: 'Wpisz, w którym roku była wizyta.',
			yearInvalid: 'Wpisz rok czterema cyframi, na przykład 2026.',
			monthRequired: 'Do dnia wybierz miesiąc albo usuń dzień.',
			dayInvalid: 'Taki dzień nie istnieje w tym miesiącu.',
			notesPlaceholder: 'Jak było? Co Cię zaskoczyło? Co warto zapamiętać?',
			artworks: 'Dzieła',
			ticked: 'Dzieła z tego miejsca są już zaznaczone. Odznacz to, czego tym razem nie było.',
			search: 'Udało się zobaczyć coś jeszcze? Szukaj w całej kolekcji',
			noMatch: 'W kolekcji nie ma takiego dzieła.',
			addArtwork: (title: string): string => `Dodaj „${title}”`,
			fromPlace: 'Z tego miejsca',
			fromElsewhere: 'Z innych miejsc',
			noPlace: 'Po wybraniu miejsca pojawią się tu jego dzieła.',
			placeEmpty:
				'W kolekcji nie ma jeszcze dzieł z tego miejsca. Te zobaczone dodasz przez wyszukiwarkę.',
			errorTitle: 'Nie udało się zapisać wizyty',
			notFoundTitle: 'Nie ma takiej wizyty',
			loadErrorTitle: 'Nie udało się wczytać wizyty'
		},
		errors: {
			notFound: 'Nie ma takiej wizyty w kronice. Może została usunięta.',
			invalid: 'Nie udało się zapisać wizyty. Sprawdź miejsce, datę i dzieła.'
		},
		trip: {
			kind: 'Podróż',
			overline: (days: number): string =>
				`Podróż · ${days} ${plural(days, { one: 'dzień', few: 'dni', many: 'dni' })}`,
			overlineApproximate: (date: string): string => `Podróż · ${date}`,
			visits: (count: number): string => visitCount(count),
			saved: (place: string, dates: string): string => `Zapisano podróż: ${place}, ${dates}.`,
			view: {
				visitsTitle: 'Wizyty w czasie podróży',
				seenTitle: 'Widziane na żywo podczas zwiedzania',
				deleted: (dates: string): string => `Usunięto podróż z ${dates}.`
			},
			deleteConfirm: {
				title: (dates: string): string => `Usunąć podróż z ${dates}?`,
				description:
					'Zniknie podróż i jej notatka. Wizyty z jej czasu zostaną w kronice, a dzieła w kolekcji.'
			},
			form: {
				editTitle: 'Edycja podróży',
				place: 'Miasto podróży',
				placeHint:
					'Podróż dotyczy jednego miasta. Jego dzieła i dzieła z zabytków w nim będą od razu zaznaczone.',
				placeRequired: 'Wpisz miasto podróży.',
				notCity:
					'Podróż może dotyczyć tylko miasta. Zmień rodzaj tego miejsca w Kartotece albo wybierz inne.',
				start: 'Przyjazd',
				startHint: 'Wystarczy miesiąc albo rok, jeśli dokładniej nie pamiętasz.',
				end: 'Wyjazd',
				endHint: 'Zostaw puste, jeśli podróż trwała jeden dzień.',
				endBeforeStart: 'Podróż nie może się skończyć, zanim się zaczęła.',
				endApproximate: 'Bez dokładnych dni podróż ma jedną datę: miesiąc albo rok.',
				endDayMissing: 'Wpisz dzień wyjazdu.',
				fromCity: 'Z tego miasta',
				fromSites: 'Z zabytków w tym mieście',
				ticked:
					'Dzieła z miasta i jego zabytków są już zaznaczone. Odznacz to, czego tym razem nie było.',
				noPlace: 'Po wybraniu miasta pojawią się tu jego dzieła.',
				errorTitle: 'Nie udało się zapisać podróży'
			}
		}
	},
	timeline: {
		title: 'Kalendarium',
		lead: 'W Kalendarium zobaczysz, jak Twoja kolekcja wiąże się z biegiem dziejów. W każdej epoce możesz zestawić dzieła i wydarzenia historyczne, aby zyskać nowy kontekst do analizy sztuki.',
		emptyTitle: 'Kalendarium jest jeszcze puste',
		empty:
			'Tutaj zobaczysz swoje dzieła na osi czasu, każde w roku swojego powstania. Dzieła pojawią się same, gdy wpiszesz im datę. Możesz też dodać wydarzenia i okresy historyczne, a ich opis i daty uzupełnić z Wikipedii, żeby widzieć, co działo się w tym samym czasie.',
		addFirst: 'Dodaj pierwsze wydarzenie',
		add: 'Dodaj wydarzenie',
		saved: (name: string): string => `Zapisano wydarzenie „${name}”.`,
		form: {
			newTitle: 'Nowe wydarzenie',
			editTitle: 'Edycja wydarzenia',
			nameRequired: 'Wpisz nazwę wydarzenia.',
			year: 'Rok',
			spanTitle: 'Lata',
			yearRequired: 'Wpisz rok wydarzenia.',
			description: 'Opis',
			descriptionPlaceholder: 'Wszystko, co warto zapamiętać',
			errorTitle: 'Nie udało się zapisać wydarzenia',
			notFoundTitle: 'Nie ma takiego wydarzenia',
			loadErrorTitle: 'Nie udało się wczytać wydarzenia',
			pickArticle: 'Wybierz inny artykuł',
			searchArticles: 'Szukaj w Wikipedii',
			removeSource: 'Usuń źródło'
		},
		articles: {
			description: (name: string): string =>
				`Wyniki z Wikipedii dla „${name}”. Wybierz ten, o który ci chodzi.`,
			none: 'Wikipedia nie zna tego wydarzenia. Wpisz daty sam.',
			failed:
				'Nie udało się połączyć z Wikipedią. Możesz wpisać daty sam albo spróbować jeszcze raz.'
		},
		replaceConfirm: {
			title: 'Zastąpić Twoje daty i opis?',
			description: 'Daty albo opis mają już Twoje zmiany. Dane z nowego artykułu je zastąpią.',
			keep: 'Zostaw moje'
		},
		loadErrorTitle: 'Nie udało się wczytać kalendarium',
		strip: 'Pasek epok',
		previous: (era: string): string => `Poprzednia epoka: ${era}`,
		next: (era: string): string => `Następna epoka: ${era}`,
		steps: {
			label: 'Skala',
			era: 'Epoka',
			'10000': '10 tysiącleci',
			'1000': 'Tysiąclecie',
			'300': 'Trzy wieki',
			'100': 'Stulecie',
			'30': 'Pokolenie'
		},
		zoomIn: 'Przybliż o krok',
		zoomOut: 'Oddal o krok',
		stage: 'Oś czasu. Strzałki przesuwają czas, plus i minus zmieniają skalę o krok.',
		stageGroup: 'Oś czasu',
		card: {
			event: 'Wydarzenie',
			period: 'Okres',
			length: (years: number): string =>
				`${years} ${plural(years, { one: 'rok', few: 'lata', many: 'lat' })}`,
			artworksOfTime: 'Dzieła z tego czasu',
			noArtworks: 'W tym czasie nie powstało żadne dzieło z Twojej kolekcji.',
			showWhole: 'Pokaż cały okres na osi',
			source: 'Na podstawie Wikipedii, CC BY-SA 4.0',
			details: 'Pokaż szczegóły',
			close: 'Zamknij panel wydarzenia'
		},
		deleteConfirm: {
			title: (name: string): string => `Usunąć wydarzenie „${name}”?`,
			description: 'Zniknie z Kalendarium. Żadne dzieło się nie zmieni.'
		},
		deleted: (name: string): string => `Usunięto wydarzenie „${name}”.`,
		openInAtelier: 'Otwórz w atelier',
		noEvents: 'Nie ma tu jeszcze wydarzeń.',
		hiddenEvents: (count: number): string =>
			`${count} ${plural(count, { one: 'wydarzenie', few: 'wydarzenia', many: 'wydarzeń' })} poza widokiem. Przybliż, żeby je zobaczyć.`,
		now: (year: string, parts: string[]): string => [year, ...parts].join(' · '),
		nowEvents: (events: string): string => `w tym czasie: ${events}`,
		lane: (name: string, count: number): string => `${name} · ${count}`,
		filters: {
			lanes: 'Okresy i style',
			intro:
				'Wybierz okresy lub style, a każdy z nich dostanie na osi własny wiersz i kolor. Pozostałe filtry zawężają dzieła widoczne w epoce.',
			lanesFull: 'Wybrano maksymalną liczbę okresów i stylów. Odznacz któryś, żeby wybrać inny.',
			periods: 'Okresy',
			styles: 'Style',
			types: 'Typ dzieła',
			authors: 'Autor',
			searchAuthors: 'Szukaj autora',
			view: 'Widok',
			events: 'Wydarzenia',
			spans: 'Zakresy dat dzieł',
			empty: 'W tej epoce nie ma dzieł, które pasują do filtrów.'
		},
		zones: {
			events: 'Wydarzenia',
			artworks: 'Dzieła'
		},
		century: (numeral: string, beforeCommonEra: boolean): string =>
			`${numeral} w.${beforeCommonEra ? ' p.n.e.' : ''}`,
		millennium: (numeral: string, beforeCommonEra: boolean): string =>
			`${numeral} tysiąclecie${beforeCommonEra ? ' p.n.e.' : ''}`,
		errors: {
			notFound: 'Nie ma takiego wydarzenia w Kalendarium. Może zostało usunięte.',
			invalid: 'Nie udało się zapisać wydarzenia. Sprawdź nazwę i datę.'
		}
	},
	relations: {
		title: 'Powiązania',
		span: 'Rozpiętość w czasie',
		artworkYears: (from: string, to: string): string =>
			from === to ? `Twoje dzieła z roku ${from}` : `Twoje dzieła z lat ${from} – ${to}`,
		noYears: 'Żadne z tych dzieł nie ma daty',
		bounds: {
			era: (from: string, to: string): string => `w epoce ${from} – ${to}`,
			author: (from: string, to: string): string => `w ciągu życia ${from} – ${to}`,
			event: (from: string, to: string): string =>
				from === to ? `w roku ${from}` : `w latach ${from} – ${to}`
		},
		together: 'Najczęściej razem',
		hierarchy: 'W tej epoce',
		groups: {
			periods: 'Okresy',
			styles: 'Style',
			authors: 'Autorzy',
			materials: 'Materiały',
			places: 'Miejsca',
			periodsAndStyles: 'Okresy i style'
		},
		types: 'Typy dzieł',
		progress: 'Postęp w nauce',
		mastered: (count: number, total: number): string =>
			`${count} z ${total} ${total === 1 ? 'dzieła' : 'dzieł'} opanowane`,
		sameTime: 'W tym samym czasie',
		allEvents: (count: number): string => `Pokaż wszystkie (${count})`,
		otherEvents: 'Inne wydarzenia w tym czasie'
	},
	artworkRelations: {
		title: 'Powiązania',
		types: {
			studyFrom: 'Studium lub projekt do',
			studyTo: 'Ma studium lub projekt',
			copyFrom: 'Jest kopią lub reprodukcją',
			copyTo: 'Ma kopię lub reprodukcję',
			version: 'Inna wersja',
			partFrom: 'Jest częścią',
			partTo: 'Składa się z',
			insideFrom: 'Znajduje się w',
			insideTo: 'Ma w sobie',
			referenceFrom: 'Nawiązuje do',
			referenceTo: 'Jest punktem odniesienia dla',
			related: 'Powiązane z'
		},
		add: 'Dodaj powiązanie',
		type: 'Rodzaj powiązania',
		choose: 'Wybierz rodzaj',
		search: 'Szukaj dzieła',
		remove: (title: string): string => `Usuń powiązanie z „${title}”`,
		removeEmpty: 'Usuń powiązanie',
		typeRequired: 'Wybierz, jak te dzieła są powiązane.',
		artworkRequired: 'Wybierz dzieło albo usuń ten wiersz.',
		noMatch: 'Nie ma takiego dzieła w Twoim atelier.'
	},
	authorRelations: {
		title: 'Powiązania',
		band: 'Inni artyści',
		types: {
			pupilFrom: 'Jest uczniem',
			pupilTo: 'Jest nauczycielem',
			influenceFrom: 'Pod wpływem',
			influenceTo: 'Wpływ na',
			collaboration: 'Współpraca',
			family: 'Rodzina',
			related: 'Powiązani z'
		},
		add: 'Dodaj powiązanie',
		type: 'Rodzaj powiązania',
		choose: 'Wybierz rodzaj',
		search: 'Szukaj autora',
		remove: (name: string): string => `Usuń powiązanie z „${name}”`,
		removeEmpty: 'Usuń powiązanie',
		typeRequired: 'Wybierz, jak ci artyści są powiązani.',
		authorRequired: 'Wybierz autora albo usuń ten wiersz.',
		noMatch: 'Nie ma takiego autora w Twoim atelier.'
	},
	valuePage: {
		back: 'Kartoteka',
		deleteBlocked: (demonstrative: string, count: string, other: string): string =>
			`${demonstrative} ma jeszcze ${count}, więc nie da się go usunąć. Możesz go połączyć z ${other}.`,
		cityDeleteBlocked: (count: number, places: number): string =>
			`To miasto ma jeszcze ${count > 0 ? `${workCount(count)} i ` : ''}${placeCount(places)}, więc nie da się go usunąć. Możesz je połączyć z innym miastem.`,
		city: {
			places: 'Miejsca w tym mieście',
			artworks: 'Dzieła z tego miasta',
			noNotes: 'Nie masz jeszcze notatek o tym mieście.',
			noArtworks: 'Nie posiadasz w swojej kolekcji żadnego dzieła z tego miasta.'
		},
		header: (kind: string, count: string): string => `${kind} · ${count}`,
		born: (year: string): string => `ur. ${year}`,
		died: (year: string): string => `zm. ${year}`,
		eraKind: 'Epoka',
		notFoundTitle: 'Nie ma takiej wartości',
		notFound: 'Nie ma takiej wartości w Kartotece. Może została usunięta albo połączona z inną.',
		loadErrorTitle: 'Nie udało się wczytać tej strony',
		saved: 'Zapisano zmiany.',
		kinds: {
			era: {
				symbols: 'Symbole tej epoki',
				artworks: 'Dzieła z tej epoki',
				noNotes: 'Nie masz jeszcze notatek o tej epoce.',
				noArtworks: 'Nie posiadasz w swojej kolekcji żadnego dzieła z tej epoki.'
			},
			period: {
				symbols: 'Symbole tego okresu',
				artworks: 'Dzieła z tego okresu',
				noNotes: 'Nie masz jeszcze notatek o tym okresie.',
				noArtworks: 'Nie posiadasz w swojej kolekcji żadnego dzieła z tego okresu.'
			},
			style: {
				symbols: 'Symbole tego stylu',
				artworks: 'Dzieła w tym stylu',
				noNotes: 'Nie masz jeszcze notatek o tym stylu.',
				noArtworks: 'Nie posiadasz w swojej kolekcji żadnego dzieła w tym stylu.'
			},
			material: {
				symbols: 'Symbole tego materiału',
				artworks: 'Dzieła z tego materiału',
				noNotes: 'Nie masz jeszcze notatek o tym materiale.',
				noArtworks: 'Nie posiadasz w swojej kolekcji żadnego dzieła z tego materiału.'
			},
			author: {
				symbols: 'Symbole tego autora',
				artworks: 'Dzieła tego autora',
				noNotes: 'Nie masz jeszcze notatek o tym autorze.',
				noArtworks: 'Nie posiadasz w swojej kolekcji żadnego dzieła tego autora.'
			},
			location: {
				symbols: 'Symbole tego miejsca',
				artworks: 'Dzieła z tego miejsca',
				noNotes: 'Nie masz jeszcze notatek o tym miejscu.',
				noArtworks: 'Nie posiadasz w swojej kolekcji żadnego dzieła z tego miejsca.'
			}
		}
	},
	valueForm: {
		nameRequired: 'Wpisz nazwę.',
		mergeHint: (kind: string, name: string, count: string): string =>
			`Masz już ${kind} „${name}” (${count}). Zapisz, a połączę je w jeden.`,
		eras: 'Epoki',
		periods: 'Okresy',
		noEras: 'Ten okres nie ma jeszcze epoki.',
		noPeriods: 'Ten styl nie ma jeszcze okresu.',
		addEra: 'Dodaj epokę',
		addPeriod: 'Dodaj okres',
		chooseEra: 'Wybierz epokę',
		choosePeriod: 'Wybierz okres',
		removeEra: (name: string): string => `Usuń epokę ${name}`,
		removePeriod: (name: string): string => `Usuń okres ${name}`,
		periodLocked: (period: string, count: number): string =>
			`Nie uda się odpiąć okresu „${period}” od tego stylu, bo ${workCount(count)} w tym stylu ${count === 1 ? 'ma' : 'mają'} przypisany taki okres.`,
		editTitle: (kind: string, name: string): string => `Edytuj ${kind} „${name}”`,
		newTitles: {
			material: 'Nowy materiał',
			author: 'Nowy autor',
			location: 'Nowe miejsce',
			period: 'Nowy okres',
			style: 'Nowy styl'
		},
		exists: (kind: string, name: string): string => `Masz już ${kind} „${name}”.`,
		created: (kind: string, name: string): string => `Dodano ${kind} „${name}”.`,
		eraAccusative: 'epokę',
		summary: 'Podsumowanie',
		summaryPlaceholder: 'Krótki opis do szybkiego podejrzenia przy oglądaniu dzieła.',
		notesPlaceholder: 'Wszystko, co warto zapamiętać',
		notesLinkHint:
			'Wpisz @, żeby dodać odnośnik do autora, epoki albo miejsca, albo #, żeby dodać odnośnik do dzieła.',
		errorTitle: 'Nie udało się zapisać zmian',
		portrait: {
			label: 'Portret',
			find: 'Znajdź portret',
			findOther: 'Wybierz inny',
			findHint: 'Wpisz nazwę, żeby znaleźć portret',
			own: 'Własny portret',
			changeOwn: 'Zmień własny',
			ownTitle: 'Dodaj własny portret',
			changeOwnTitle: 'Zmień własny portret',
			remove: 'Usuń portret'
		},
		lifeYears: 'Lata życia',
		birthYear: 'Rok urodzenia',
		deathYear: 'Rok śmierci',
		birthBeforeCommonEra: 'p.n.e. (urodzenie)',
		deathBeforeCommonEra: 'p.n.e. (śmierć)',
		lifeYearsOrder: 'Rok śmierci nie może być wcześniejszy niż rok urodzenia.',
		sortByOther: 'Sortuj inaczej niż po nazwie',
		sortName: 'Sortuj jako',
		sortNameHint: 'Po tej wartości będą sortowani autorzy.',
		country: 'Kraj',
		countryPlaceholder: 'Zacznij wpisywać nazwę kraju, żeby zobaczyć listę opcji',
		countryHint: 'Wybierz kraj z listy.',
		city: 'Miasto',
		cityPlaceholder: 'Zacznij wpisywać nazwę miasta, żeby zobaczyć listę opcji',
		cityHint: 'Wybierz miasto z listy albo dodaj nowe.',
		cityOnMap: (city: string): string => `Na mapie w mieście ${city}.`,
		authorCountry: 'Kraj autora',
		authorCountryHint: 'Wpisz kraj lub krainę.',
		placeType: 'Typ miejsca',
		placeTypes: {
			museum: 'Muzeum',
			gallery: 'Galeria',
			private_collection: 'Kolekcja prywatna',
			on_site: 'Na miejscu',
			city: 'Miasto'
		}
	},
	exhibitions: {
		title: 'Wystawy',
		kind: 'Wystawa',
		lead: 'Opowieści, które układasz z dzieł swojego atelier. Wystawy pozwalają wykorzystać kolekcję do szukania powiązań w sztuce, budowania porównań i zapisywania własnych komentarzy.',
		count: (count: number): string =>
			`${count} ${plural(count, { one: 'wystawa', few: 'wystawy', many: 'wystaw' })}`,
		add: 'Dodaj wystawę',
		addFirst: 'Dodaj pierwszą wystawę',
		adding: 'Dodawanie…',
		search: 'Szukaj wystawy',
		sortLabel: 'Sortuj',
		sorts: {
			changed: 'Ostatnio zmienione',
			name: 'Alfabetycznie',
			count: 'Najwięcej dzieł'
		},
		noResults: (query: string): string =>
			`Nic nie pasuje do „${query}”. Sprawdź pisownię albo wpisz krótszy fragment tytułu.`,
		newTitle: 'Nowa wystawa',
		nameLabel: 'Tytuł wystawy',
		nameRequired: 'Wpisz tytuł wystawy.',
		emptyTitle: 'Pierwszy wernisaż dopiero przed Tobą',
		empty:
			'Wybierz temat przewodni i zbuduj jego historię z dzieł Twojego atelier i własnych wniosków.',
		posterMeta: (count: number, changed: string): string =>
			`${workCount(count)} · zmieniona ${changed}`,
		onExhibitions: (count: number): string => exhibitionCount(count),
		artworkCount: (count: number): string => workCount(count),
		changedToday: 'dziś',
		loadErrorTitle: 'Nie udało się wczytać wystaw',
		addErrorTitle: 'Nie udało się dodać wystawy',
		view: {
			notFoundTitle: 'Nie ma takiej wystawy',
			loadErrorTitle: 'Nie udało się wczytać wystawy',
			back: 'Wystawy',
			edit: 'Edytuj',
			done: 'Gotowe',
			delete: 'Usuń',
			titleLabel: 'Tytuł wystawy',
			emptyBody: 'Tu zaczyna się Twoja opowieść. Dodaj tekst albo dzieło z panelu obok.',
			missingArtwork: 'Dzieła nie ma w atelier',
			archivedArtwork: 'Dzieło jest w Archiwum',
			flip: 'Notatka do dzieła',
			noteOf: (title: string): string => `Notatka do dzieła „${title}”`,
			noNote: 'To dzieło nie ma już notatki.',
			loadingNote: 'Wczytywanie notatki…'
		},
		save: {
			saving: 'Zapisywanie…',
			saved: 'Zapisano',
			untitled: 'Wpisz tytuł, żeby zapisać zmiany',
			failed: 'Nie udało się zapisać. Kolejna próba za chwilę.',
			conflict:
				'Ta wystawa w międzyczasie zmieniła swój kształt, więc Twoich ostatnich zmian nie udało się zapisać. Odśwież stronę, żeby zobaczyć najnowszą wersję.',
			conflictTitle: 'Nie zapisano zmian',
			limitTitle: 'Nie zapisano zmian',
			keepEditing: 'Wróć do wystawy'
		},
		poster: {
			open: 'Zmień afisz',
			title: 'Afisz wystawy',
			description:
				'Wybierz dzieło, które ma stać się afiszem wystawy, wykadruj je i dopasuj za pomocą filtrów.',
			artwork: 'Dzieło na afiszu',
			image: 'Obraz',
			imageLabel: (position: number, count: number): string => `Obraz ${position} z ${count}`,
			crop: 'Kadr',
			zoom: 'Przybliżenie',
			dragHint: 'Przeciągnij obraz, żeby przesunąć kadr.',
			filters: 'Barwy i światło',
			filterLabels: {
				grayscale: 'Szarość',
				sepia: 'Sepia',
				brightness: 'Jasność',
				contrast: 'Kontrast',
				saturate: 'Nasycenie'
			},
			reset: 'Zacznij od nowa',
			resetHint: 'Afiszem znów będzie pierwsze dzieło wystawy, bez kadru i filtrów.',
			saved: 'Zapisano afisz.',
			missing: 'Dzieło z afisza zniknęło z wystawy. Do jego powrotu afisz tworzy pierwsze dzieło.',
			noArtworks: 'Dodaj do wystawy pierwsze dzieło, aby móc stworzyć afisz.',
			saveErrorTitle: 'Nie udało się zapisać afisza. Spróbuj jeszcze raz.'
		},
		panel: {
			title: 'Przybornik',
			open: 'Rozwiń Przybornik',
			close: 'Zwiń Przybornik',
			textTitle: 'Tekst',
			paragraph: 'Akapit',
			heading: 'Nagłówek',
			quote: 'Cytat',
			divider: 'Odstęp',
			artworksTitle: 'Dzieła',
			addAs: 'Dodaj jako',
			search: 'Szukaj dzieła',
			searchPlaceholder: 'Tytuł, autor albo numer',
			recent: 'Ostatnio dodane',
			found: (count: number): string => `Znalezione: ${count}`,
			noMatch: 'Nic nie pasuje. Sprawdź pisownię albo przeglądaj całe atelier.',
			browse: 'Przeglądaj całe atelier…',
			addMissing: 'Dodaj dzieło, którego brakuje',
			glossaryTitle: 'Słowniczek',
			searchTerm: 'Szukaj hasła',
			searchTermPlaceholder: 'Nazwa albo synonim',
			termsByName: 'Hasła od A do Z',
			noTerm: 'Nic nie pasuje. Sprawdź pisownię albo dodaj nowe pojęcie.',
			createTerm: (name: string): string => `Dodaj pojęcie „${name}”`,
			createFigure: (name: string): string => `Dodaj postać „${name}”`,
			noTerms: 'W Słowniczku nie ma jeszcze haseł.',
			browseGlossary: 'Otwórz Słowniczek…',
			glossaryAs: 'Dodaj jako',
			termKind: 'Pojęcie',
			symbolKind: 'Symbol',
			searchSymbol: 'Szukaj symbolu',
			searchSymbolPlaceholder: 'Nazwa symbolu',
			symbolsByName: 'Symbole od A do Z',
			noSymbol: 'Nic nie pasuje. Sprawdź pisownię albo dodaj nowy symbol.',
			createSymbol: (name: string): string => `Dodaj symbol „${name}”`,
			noSymbols: 'W atlasie nie ma jeszcze symboli.',
			browseSymbols: 'Otwórz atlas symboli…',
			empty: 'W atelier nie ma jeszcze dzieł.',
			loadError: 'Nie udało się wczytać dzieł.'
		},
		closeUp: {
			caption: 'Szczegół: ',
			label: (title: string): string => `Szczegół: ${title}`
		},
		paletteDialog: {
			title: 'Paleta kolejnego dzieła'
		},
		closeUpDialog: {
			title: 'Szczegół',
			hint: 'Wybierz pinezkę, której fragment pokaże szczegół.',
			loading: 'Wczytywanie pinezek…',
			loadError: 'Nie udało się wczytać pinezek. Spróbuj ponownie za chwilę.',
			noPins: 'To dzieło nie ma jeszcze pinezek. Wbij je lupą w widoku dzieła, a potem wróć tutaj.',
			openArtwork: 'Otwórz dzieło',
			pin: (number: number): string => `Pinezka ${number}`
		},
		blocks: {
			textBlock: 'Tekst',
			heading: 'Nagłówek',
			quote: 'Cytat',
			artwork: 'Dzieło',
			palette: 'Paleta',
			closeUp: 'Szczegół',
			divider: 'Odstęp',
			term: 'Hasło',
			termOf: (name: string): string => `Hasło ze Słowniczka: ${name}`,
			symbol: 'Symbol',
			symbolOf: (name: string): string => `Symbol z atlasu: ${name}`,
			textHint: 'Pisz tutaj…',
			headingHint: 'Wpisz nagłówek',
			quoteHint: 'Wpisz cytat'
		},
		bar: {
			label: (block: string): string => `Blok: ${block}`,
			move: (block: string): string => `${block}: przeciągnij, żeby przenieść`,
			up: 'W górę',
			down: 'W dół',
			remove: 'Usuń z wystawy',
			bold: 'Pogrubienie',
			italic: 'Kursywa',
			heading: 'Nagłówek',
			bulletList: 'Lista',
			orderedList: 'Lista numerowana',
			line: 'Linia',
			position: 'Położenie',
			meaning: 'Znaczenie',
			allMeanings: 'Wszystkie znaczenia',
			addMore: 'Dodaj kolejny',
			full: 'Zestaw ma już pięć elementów',
			removeItem: (number: number): string => `Usuń element ${number} z zestawu`,
			place: (valign: string, align: string): string =>
				`${{ top: 'U góry', middle: 'W połowie', bottom: 'Na dole' }[valign] ?? valign}, ${{ left: 'z lewej', center: 'na środku', right: 'z prawej' }[align] ?? align}`
		},
		deleteConfirm: {
			title: (title: string): string => `Przenieść wystawę „${title}” do Archiwum?`,
			description:
				'Wystawa zniknie z listy. Dzieła zostaną w atelier, a wystawę przywrócisz z Archiwum.',
			confirm: 'Przenieś do Archiwum',
			moving: 'Przenoszenie…',
			errorTitle: 'Nie udało się przenieść wystawy'
		},
		moved: 'Przeniesiono wystawę do Archiwum.',
		limits: {
			artworks:
				'Ta wystawa ma już 100 dzieł, czyli najwięcej, ile się zmieści. Może warto podzielić ją na dwie?',
			blocks:
				'Ta wystawa ma już 300 elementów, czyli najwięcej, ile się zmieści. Może warto podzielić ją na dwie?',
			noPalette:
				'Z obrazu tego dzieła nie da się odczytać kolorów, więc paleta nie została dodana.',
			noImage: 'To dzieło nie ma obrazu, więc nie ma z czego zebrać palety.'
		},
		errors: {
			notFound: 'Nie ma takiej wystawy.',
			invalid: 'Tej wystawy nie da się zapisać w obecnym kształcie.',
			tooBig: 'Ta wystawa jest za duża, żeby ją zapisać. Może warto podzielić ją na dwie?'
		}
	},
	albums: {
		title: 'Albumy',
		count: (count: number): string =>
			`${count} ${plural(count, { one: 'album', few: 'albumy', many: 'albumów' })}`,
		lead: 'Gotowe zestawy dzieł wraz z podstawowymi danymi, skupione wokół konkretnego punktu w czasie lub motywu. Możesz je dodać do swojej kolekcji w całości lub wybrać tylko te pozycje, którymi chcesz zasilić atelier.',
		empty: 'Nie ma tu jeszcze żadnego albumu.',
		loadErrorTitle: 'Nie udało się wczytać albumów',
		albumLoadErrorTitle: 'Nie udało się wczytać albumu',
		loadError: 'Nie udało się wczytać plików albumu. Odśwież stronę i spróbuj jeszcze raz.',
		notFound: 'Nie ma takiego albumu.',
		backToList: 'Wróć do albumów',
		counts: (artworks: number, terms: number, events: number): string =>
			[
				workCount(artworks),
				terms > 0
					? `${terms} ${plural(terms, { one: 'pojęcie', few: 'pojęcia', many: 'pojęć' })}`
					: '',
				events > 0
					? `${events} ${plural(events, { one: 'wydarzenie', few: 'wydarzenia', many: 'wydarzeń' })}`
					: ''
			]
				.filter(Boolean)
				.join(' · '),
		owned: (owned: number, total: number): string =>
			`${owned} z ${total} ${plural(owned, { one: 'jest', few: 'są', many: 'jest' })} w Twoim atelier`,
		search: 'Szukaj w albumie',
		selectAll: 'Zaznacz wszystkie',
		deselectAll: 'Odznacz wszystkie',
		inAtelier: (number: string): string => `W atelier · ${number}`,
		compare: 'Porównaj z wersją z albumu',
		similar: (number: string): string => `Podobne do ${number}`,
		selected: { before: 'Zaznaczono ', after: (total: number): string => ` z ${total}` },
		add: (count: number): string =>
			`Dodaj ${count} ${plural(count, { one: 'dzieło', few: 'dzieła', many: 'dzieł' })}`,
		noResults: (query: string): string =>
			`Nic nie pasuje do „${query}”. Sprawdź pisownię albo wpisz krótszy fragment tytułu.`,
		emptyWallHint: {
			before: 'Nie wiesz, od czego zacząć? Zajrzyj do ',
			link: 'Albumów',
			after: ': to gotowe zestawy dzieł, które mogą pomóc w rozwoju Twojej kolekcji.'
		},
		smallWallHint: { before: 'Szukasz kolejnych dzieł? Zajrzyj do ', link: 'Albumów', after: '.' },
		walk: {
			listLabel: 'Dzieła do dodania',
			progress: (position: number, total: number): string => `${position} z ${total}`,
			saved: 'dodane',
			merged: 'uzupełnione',
			skipped: 'pominięte',
			finish: 'Zakończ',
			skip: 'Pomiń',
			saveAndNext: 'Zapisz i przejdź dalej',
			saveAndFinish: 'Zapisz i zakończ',
			similar: (number: string): string =>
				`W Twoim atelier jest już podobne dzieło ${number}. Zaznacz, co z wersji z albumu ma do niego trafić, albo, jeśli to inne dzieło, dodaj je jako nowe.`,
			addAsNew: 'To inne dzieło, dodaj jako nowe',
			chosen: (number: string): string =>
				`Porównujesz je z dziełem ${number} z Twojego atelier. Zaznacz, co z wersji z albumu ma do niego trafić.`,
			inAtelier: 'Mam je już w atelier',
			pickLead: 'Które dzieło z atelier to',
			backToForm: 'Wróć do formularza',
			takenElsewhere: (number: string): string =>
				`Dzieło ${number} zostało już dodane z innego wpisu albumu. Wybierz inne dzieło albo wróć do formularza.`,
			loading: 'Wczytywanie dzieła…',
			done: (album: string, artworks: number, completed: number): string =>
				`Gotowe, z albumu „${album}” ${albumOutcome(artworks, completed)}.`
		},
		closing: {
			title: 'Co jeszcze zabrać z albumu?',
			intro:
				'Album opisuje też pojęcia, postacie, wydarzenia i hasła kartoteki związane z dodanymi dziełami. Zaznacz, co chcesz dodać do atelier; każdy zaznaczony element przejdziesz w osobnym formularzu, w którym możesz go poprawić.',
			loadError:
				'Nie udało się sprawdzić, co masz już w atelier. Odśwież stronę i spróbuj jeszcze raz.',
			parts: {
				terms: 'Pojęcia',
				figures: 'Postacie',
				events: 'Wydarzenia',
				values: 'Kartoteka'
			},
			states: {
				new: 'nowe',
				present: 'już w Atelier',
				fill: 'uzupełnienie',
				description: 'nowy opis'
			},
			skipAll: 'Pomiń wszystkie',
			add: (count: number): string =>
				`Dodaj ${count} ${plural(count, { one: 'element', few: 'elementy', many: 'elementów' })}`,
			progress: (position: number, total: number): string => `${position} z ${total}`,
			listLabel: 'Elementy do dodania',
			appendNote: 'Dopisz na końcu notatki',
			done: (album: string, artworks: number, completed: number, others: number): string =>
				`Gotowe, z albumu „${album}” ${albumOutcome(artworks, completed)} oraz dodano ${others} ${plural(others, { one: 'inny element', few: 'inne elementy', many: 'innych elementów' })}.`
		}
	},
	trash: {
		title: 'Archiwum',
		lead: 'Trafiają tu dzieła i wystawy, które usuniesz z atelier. Możesz je stąd przywrócić albo usunąć na zawsze.',
		emptyTitle: 'Archiwum jest puste',
		empty:
			'Trafiają tu dzieła, które usuniesz z atelier. Stąd możesz je przywrócić albo usunąć na zawsze.',
		loadErrorTitle: 'Nie udało się wczytać Archiwum',
		actionErrorTitle: 'Nie udało się zmienić Archiwum',
		deletedOn: (date: string): string => `w Archiwum od ${date}`,
		today: 'dziś',
		restore: 'Przywróć',
		restoring: 'Przywracanie…',
		deleteForever: 'Usuń na zawsze',
		moveTitle: (number: string): string => `Przenieść ${number} do Archiwum?`,
		moveDescription: 'Dzieło zniknie z atelier. Przywrócisz je z Archiwum.',
		move: 'Przenieś do Archiwum',
		moving: 'Przenoszenie…',
		moved: (number: string): string => `Przeniesiono ${number} do Archiwum.`,
		restored: (number: string): string => `Przywrócono ${number}.`,
		deleteTitle: (number: string): string => `Usunąć ${number} na zawsze?`,
		deleteDescription: (number: string): string =>
			`Dzieło ${number} i Twój obraz znikną bezpowrotnie.`,
		deleted: (number: string): string => `Usunięto ${number} na zawsze.`,
		tabsLabel: 'Co jest w Archiwum',
		tabs: { artworks: 'Dzieła', exhibitions: 'Wystawy' },
		exhibitionsEmpty:
			'Nie ma tu żadnej wystawy. Trafiają tu wystawy, które postanowisz wycofać. Stąd możesz je przywrócić lub usunąć na zawsze.',
		exhibitionMeta: (count: number, date: string): string => `${workCount(count)} · ${date}`,
		exhibitionRestored: (title: string): string => `Przywrócono wystawę „${title}”.`,
		exhibitionDeleteTitle: (title: string): string => `Usunąć wystawę „${title}” na zawsze?`,
		exhibitionDeleteDescription:
			'Wystawa zniknie bezpowrotnie. Dzieła z kolekcji zostaną w Atelier.',
		exhibitionDeleted: (title: string): string => `Usunięto wystawę „${title}” na zawsze.`,
		clear: 'Wyczyść Archiwum',
		clearTitle: 'Wyczyścić Archiwum?',
		clearDescription: (artworks: number, exhibitions: number): string => {
			const parts = [
				...(artworks > 0 ? [`${workCount(artworks)} razem z Twoimi obrazami`] : []),
				...(exhibitions > 0 ? [archivedExhibitionCount(exhibitions)] : [])
			];
			const verb =
				parts.length > 1
					? 'znikną'
					: plural(artworks || exhibitions, { one: 'zniknie', few: 'znikną', many: 'zniknie' });
			return `${parts.join(' i ')} ${verb} bezpowrotnie.`;
		},
		clearUnderstood: 'Rozumiem, że tego nie da się cofnąć',
		clearing: 'Czyszczenie…',
		cleared: 'Wyczyszczono Archiwum.',
		clearErrorTitle: 'Nie udało się wyczyścić Archiwum'
	}
};

type PluralForms = Record<'one' | 'few' | 'many', string>;

const pluralRules = new Intl.PluralRules('pl');

function minuteCount(count: number): string {
	return `${count} ${plural(count, { one: 'minutę', few: 'minuty', many: 'minut' })}`;
}

function counter(unit: string): (next?: number) => string {
	return (next) => (next === undefined ? unit : `z ${next} ${unit}`);
}

function pointCount(count: number): string {
	return `${count} ${plural(count, { one: 'punkt', few: 'punkty', many: 'punktów' })}`;
}

function exhibitionCount(count: number): string {
	return `Na ${count} ${plural(count, { one: 'wystawie', few: 'wystawach', many: 'wystawach' })}`;
}

function tripCount(count: number): string {
	return `${count} ${plural(count, { one: 'podróż', few: 'podróże', many: 'podróży' })}`;
}

function visitCount(count: number): string {
	return `${count} ${plural(count, { one: 'wizyta', few: 'wizyty', many: 'wizyt' })}`;
}

function placeCount(count: number): string {
	return `${count} ${plural(count, { one: 'miejsce', few: 'miejsca', many: 'miejsc' })}`;
}

function archivedExhibitionCount(count: number): string {
	return `${count} ${plural(count, { one: 'wystawa', few: 'wystawy', many: 'wystaw' })}`;
}

function albumOutcome(added: number, completed: number): string {
	const addedText = `dodano ${workCount(added)}`;
	if (completed === 0) return addedText;
	const completedText = `uzupełniono ${workCount(completed)} w atelier`;
	return added === 0 ? completedText : `${addedText} i ${completedText}`;
}

function workCount(count: number): string {
	return `${count} ${plural(count, { one: 'dzieło', few: 'dzieła', many: 'dzieł' })}`;
}

function plural(count: number, forms: PluralForms): string {
	const category = pluralRules.select(count);
	return category === 'one' || category === 'few' ? forms[category] : forms.many;
}
