import { describe, expect, it } from 'vitest';
import { defaultUiMessages } from '../messages/messages';
import { polishUiMessages } from './polish-ui-messages';

describe('polishUiMessages', () => {
	it('names a value in Polish quotation marks', () => {
		expect(polishUiMessages.valueField.add('barok')).toBe('+ Dodaj „barok”');
		expect(polishUiMessages.valueField.addAnyway('barok')).toBe('+ Dodaj „barok” mimo to');
		expect(polishUiMessages.valueField.similar('barok')).toBe('Masz już „barok”');
		expect(polishUiMessages.valueField.remove('barok')).toBe('Usuń barok');
		expect(polishUiMessages.searchSelect.clear('Epoka')).toBe('Wyczyść: Epoka');
	});

	it('translates every text the library has', () => {
		expect(Object.keys(polishUiMessages).sort()).toEqual(Object.keys(defaultUiMessages).sort());
		expect(polishUiMessages.showPassword).not.toBe(defaultUiMessages.showPassword);
	});
});
