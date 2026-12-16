import { describe, expect, it } from 'vitest';
import {
	authorizationServer,
	mcpResourceUrl,
	protectedResourceMetadata,
	resourceMetadataUrl
} from './protected-resource.ts';

describe('protected resource', () => {
	it('names the MCP endpoint of the origin as the resource', () => {
		expect(mcpResourceUrl('https://app.example.test').href).toBe('https://app.example.test/mcp');
		expect(resourceMetadataUrl('https://app.example.test')).toBe(
			'https://app.example.test/.well-known/oauth-protected-resource/mcp'
		);
	});

	it('points at Supabase Auth as the authorization server', () => {
		expect(authorizationServer('https://project.example.test')).toBe(
			'https://project.example.test/auth/v1'
		);
		expect(authorizationServer('https://project.example.test/')).toBe(
			'https://project.example.test/auth/v1'
		);
	});

	it('builds the metadata document', () => {
		expect(
			protectedResourceMetadata('https://app.example.test', 'https://project.example.test')
		).toEqual({
			resource: 'https://app.example.test/mcp',
			authorization_servers: ['https://project.example.test/auth/v1'],
			bearer_methods_supported: ['header'],
			resource_name: 'Study Atelier'
		});
	});
});
