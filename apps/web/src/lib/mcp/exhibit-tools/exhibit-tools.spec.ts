import { createMcpHandler, McpServer } from '@modelcontextprotocol/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { registerExhibitTools } from './exhibit-tools.ts';

const config = { supabaseUrl: 'https://project.example.test', publishableKey: 'publishable' };

const draft = {
	code: 'eras',
	name: 'Nowa nazwa',
	about: 'Nowy opis.',
	curiosities: [{ tier: 2, text: 'Ciekawostka.', source: 'https://example.org/two' }]
};

function json(body: unknown, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' }
	});
}

function stubRest(body: unknown, status = 200): void {
	vi.stubGlobal('fetch', vi.fn().mockResolvedValue(json(body, status)));
}

async function call(method: string, params: unknown): Promise<Record<string, unknown>> {
	const handler = createMcpHandler(() => {
		const server = new McpServer({ name: 'test', version: '1' });
		registerExhibitTools(server, config, 'admin-token');
		return server;
	});
	const response = await handler.fetch(
		new Request('https://app.example.test/mcp', {
			method: 'POST',
			headers: {
				accept: 'application/json, text/event-stream',
				'content-type': 'application/json',
				'mcp-protocol-version': '2025-11-25'
			},
			body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params })
		})
	);
	const text = await response.text();
	const data = text.startsWith('{') ? text : (/^data: (.*)$/m.exec(text)?.[1] ?? '{}');
	return (JSON.parse(data) as { result: Record<string, unknown> }).result;
}

function tool(name: string, args: unknown): Promise<Record<string, unknown>> {
	return call('tools/call', { name, arguments: args });
}

function message(result: Record<string, unknown>): string {
	return (result.content as { text: string }[])[0].text;
}

describe('registerExhibitTools', () => {
	afterEach(() => vi.unstubAllGlobals());

	it('offers reading an exhibit and saving its draft, neither of them publishing', async () => {
		const { tools } = (await call('tools/list', {})) as {
			tools: { name: string; description: string; annotations: Record<string, boolean> }[];
		};

		expect(tools.map((entry) => [entry.name, entry.annotations.readOnlyHint])).toEqual([
			['get_exhibit', true],
			['save_exhibit_draft', false]
		]);
		expect(tools[1].description).toContain('/admin');
		expect(tools[1].description).toContain('cannot publish');
	});

	it('returns both versions of an exhibit', async () => {
		stubRest([
			{
				code: 'eras',
				thresholds: [1, 5],
				exhibit_texts: [
					{ version: 'published', name: 'Epoki', about: 'Opis.', exhibit_curiosities: [] }
				]
			}
		]);

		expect(JSON.parse(message(await tool('get_exhibit', { code: 'eras' })))).toEqual({
			code: 'eras',
			tiers: 2,
			published: { name: 'Epoki', about: 'Opis.', curiosities: [] },
			draft: null
		});
	});

	it('reports an unknown code as a tool error', async () => {
		stubRest([]);

		const result = await tool('get_exhibit', { code: 'nowhere' });

		expect(result.isError).toBe(true);
		expect(message(result)).toBe(
			'There is no exhibit with the code "nowhere". list_exhibits lists the codes.'
		);
	});

	it('saves a valid draft and points at /admin for publishing', async () => {
		stubRest(true);

		const result = await tool('save_exhibit_draft', draft);

		expect(result.isError).toBeUndefined();
		expect(message(result)).toBe(
			'The draft of "eras" is saved. The owner reads it and publishes it in /admin.'
		);
	});

	it('says when the texts equal the published version', async () => {
		stubRest(false);

		expect(message(await tool('save_exhibit_draft', draft))).toContain('so no draft was saved');
	});

	it('refuses an invalid draft before writing anything', async () => {
		stubRest(true);

		const result = await tool('save_exhibit_draft', {
			...draft,
			name: ' ',
			curiosities: [{ tier: 1, text: 'Tekst.', source: 'example.org' }]
		});

		expect(result.isError).toBe(true);
		expect(message(result)).toBe(
			[
				'The draft was not saved:',
				'- The name is empty.',
				'- Curiosity 1 (tier 1): the source must be one http or https link without spaces.'
			].join('\n')
		);
		expect(fetch).not.toHaveBeenCalled();
	});

	it('reports an unknown code and a database error as tool errors', async () => {
		stubRest({ code: 'PT404', message: 'there is no exhibit with the code nowhere' }, 404);
		expect(message(await tool('save_exhibit_draft', { ...draft, code: 'nowhere' }))).toContain(
			'There is no exhibit with the code "nowhere"'
		);

		stubRest({ code: '22023', message: 'the exhibit eras has 1 tiers' }, 400);
		const result = await tool('save_exhibit_draft', draft);
		expect(result).toMatchObject({ isError: true });
		expect(message(result)).toBe('the exhibit eras has 1 tiers');
	});
});
