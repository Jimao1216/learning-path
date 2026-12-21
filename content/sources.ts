import type { Source } from './schema';
import generated from './sources.generated.json';

/**
 * Resource catalog shown in the in-app library.
 * Generated from resources/sources/lesson-XX-sources.md via `npm run sync:sources` – edit the markdown, not the JSON.
 */
export const sources = generated as Source[];
