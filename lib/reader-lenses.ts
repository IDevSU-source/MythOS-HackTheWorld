import type { ContentSection } from './content-parser';

// Editorial examples, not executable software or claims about physical reality.
// Keep the upstream generated corpus unchanged.
export function addReaderLenses(id: string, sections: ContentSection[]): ContentSection[] {
  if (id !== 'src_00_introduction_00_directory_structure') return sections;
  const result: ContentSection[] = [];
  for (const section of sections) {
    result.push(section);
    if (section.type === 'body' && section.content.includes('two distinct partitions')) {
      result.push(
        { type: 'subheading', content: 'MythOS code lens — directory map' },
        { type: 'code', language: 'yaml', content: 'tps:\n  core_protocol:\n    chapters: [1, 2, 3, 4, 5, 6, 7, 8]\n    checkpoints: 6\n  personal_codex:\n    chapters: [9, 10, 11, 12, 13, 14, 15]\n    optional: true' },
        { type: 'body', content: 'This illustrative YAML maps the two partitions described above. The core protocol contains eight chapters and six checkpoints; the personal codex contains optional side quests. The indentation shows which properties belong to each partition. This is a reading aid, not an executable configuration.' },
      );
    }
  }
  return result;
}
