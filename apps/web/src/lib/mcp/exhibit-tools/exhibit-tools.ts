import { fromJsonSchema, type CallToolResult, type McpServer } from '@modelcontextprotocol/server';
import { draftProblems } from '#lib/mcp/exhibit-draft/exhibit-draft.ts';
import { readExhibit, saveExhibitDraft } from '#lib/mcp/exhibit-texts-data/exhibit-texts-data.ts';
import type { ExhibitDraft } from '#lib/mcp/types/exhibit-draft.ts';
import type { McpConfig } from '#lib/mcp/types/mcp-config.ts';

const GET_DESCRIPTION = `Reads the texts of one exhibit of Ekspozycja, the museum career of Study Atelier, a Polish app for learning art history. Learners see the published texts in the exhibit's display case: the name of the exhibit, a short description (about) of the engraving it shows, and curiosities on the exhibit's theme, each revealed when the learner reaches its tier and each with the link to the source that confirms it. The texts are in Polish.

Returns the code, the number of tiers of the exhibit, the published version and the draft (null when there is none). Read this before writing a draft, and start from the draft when there is one, otherwise from the published version.`;

const SAVE_DESCRIPTION = `Saves the draft of one exhibit's texts: its name, its description (about) and its curiosities. Write them in Polish, in the style of the published texts. The owner reads every draft and publishes or discards it in /admin of the app; learners see only the published version, and this tool cannot publish.

The draft is saved whole and replaces any earlier draft of the exhibit, so send every curiosity the exhibit should have once published: a curiosity left out disappears when the owner publishes. Each curiosity belongs to one tier, from 1 to the number of tiers get_exhibit returns, with at most one curiosity per tier. The tiers need not match the published ones: a curiosity may go to a tier that has none yet, and a tier may stay without one. Texts identical to the published version are not saved.

The rules of the published texts: the name of an exhibit names an object or a place, then whose or where it is, after what its engraving shows, never a scene, an event, the engraver or the title of a work. A curiosity stays on the exhibit's theme, has at most three sentences and about 350 characters, first says what its subject is and only then gives the fact, puts titles of works in „…”, writes numbers as digits and never starts with "Czy wiesz, że". Its source is one page of a museum or another institution, Britannica, Smarthistory, a university or major press, never Wikipedia, Wikimedia, Wikidata or Wiktionary, and that page states every fact of the text.`;

const LINK = '/admin';

const codeSchema = fromJsonSchema<{ code: string }>({
	type: 'object',
	properties: {
		code: { type: 'string', description: 'The code of the exhibit, from list_exhibits' }
	},
	required: ['code'],
	additionalProperties: false
});

const draftSchema = fromJsonSchema<ExhibitDraft>({
	type: 'object',
	properties: {
		code: { type: 'string', description: 'The code of the exhibit, from list_exhibits' },
		name: { type: 'string', description: 'The name of the exhibit, in Polish' },
		about: { type: 'string', description: 'The description of the engraving, in Polish' },
		curiosities: {
			type: 'array',
			description: 'Every curiosity of the exhibit, at most one per tier',
			items: {
				type: 'object',
				properties: {
					tier: { type: 'integer', description: 'The tier that reveals the curiosity, from 1' },
					text: { type: 'string', description: 'The curiosity, in Polish' },
					source: { type: 'string', description: 'One http or https link to the source' }
				},
				required: ['tier', 'text', 'source'],
				additionalProperties: false
			}
		}
	},
	required: ['code', 'name', 'about', 'curiosities'],
	additionalProperties: false
});

function text(message: string, isError = false): CallToolResult {
	return { ...(isError ? { isError } : {}), content: [{ type: 'text', text: message }] };
}

function missing(code: string): CallToolResult {
	return text(`There is no exhibit with the code "${code}". list_exhibits lists the codes.`, true);
}

async function getExhibit(token: string, config: McpConfig, code: string): Promise<CallToolResult> {
	const result = await readExhibit(token, config, code);
	if ('error' in result) return text(result.error, true);
	if ('missing' in result) return missing(code);
	return text(JSON.stringify(result.exhibit));
}

async function saveDraft(
	token: string,
	config: McpConfig,
	draft: ExhibitDraft
): Promise<CallToolResult> {
	const problems = draftProblems(draft);
	if (problems.length > 0)
		return text(['The draft was not saved:', ...problems.map((p) => `- ${p}`)].join('\n'), true);
	const result = await saveExhibitDraft(token, config, draft);
	if ('error' in result) return text(result.error, true);
	if ('missing' in result) return missing(draft.code);
	if (!result.saved)
		return text(
			`The texts are the same as the published version of "${draft.code}", so no draft was saved. An earlier draft of the exhibit, if there is one, stays as it was; the owner can discard it in ${LINK}.`
		);
	return text(
		`The draft of "${draft.code}" is saved. The owner reads it and publishes it in ${LINK}.`
	);
}

export function registerExhibitTools(server: McpServer, config: McpConfig, token: string): void {
	server.registerTool(
		'get_exhibit',
		{
			title: 'Read the texts of an exhibit',
			description: GET_DESCRIPTION,
			inputSchema: codeSchema,
			annotations: { readOnlyHint: true, openWorldHint: false }
		},
		({ code }) => getExhibit(token, config, code)
	);
	server.registerTool(
		'save_exhibit_draft',
		{
			title: 'Save the draft of an exhibit',
			description: SAVE_DESCRIPTION,
			inputSchema: draftSchema,
			annotations: {
				readOnlyHint: false,
				destructiveHint: true,
				idempotentHint: true,
				openWorldHint: false
			}
		},
		(draft) => saveDraft(token, config, draft)
	);
}
