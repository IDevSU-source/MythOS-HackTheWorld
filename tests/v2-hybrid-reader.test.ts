import { describe, expect, it } from 'vitest';
import { parseMarkdownToSections } from '../lib/content-parser';

describe('V2 hybrid reader', () => {
  it('preserves prose, language and indentation in reading order', () => {
    const source = ['Explain the concept.', '', '```yaml', 'system:', '  ready: true', '```', '', 'Interpret the example.'].join('\n');
    expect(parseMarkdownToSections(source)).toEqual([
      { type: 'body', content: 'Explain the concept.' },
      { type: 'code', language: 'yaml', content: 'system:\n  ready: true' },
      { type: 'body', content: 'Interpret the example.' },
    ]);
  });
  it('retains unlabelled code and blank lines', () => {
    expect(parseMarkdownToSections('```\na\n\n  b\n```')).toEqual([
      { type: 'code', content: 'a\n\n  b', language: undefined },
    ]);
  });
});
