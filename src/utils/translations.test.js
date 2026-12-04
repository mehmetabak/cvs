import { describe, expect, it } from 'vitest';
import { translateText } from './translations';

describe('UI translations', () => {
  it('translates known interface strings and preserves unknown data', () => {
    expect(translateText('Ders Programı', 'en')).toBe('Course Schedule');
    expect(translateText('2026-2027 Kurulları', 'en')).toBe('2026-2027 Committees');
    expect(translateText('3. Hafta', 'en')).toBe('Week 3');
    expect(translateText('4 Soru', 'en')).toBe('4 questions');
    expect(translateText('Anatomi', 'en')).toBe('Anatomi');
  });

  it('keeps Turkish as the default language', () => {
    expect(translateText('Ders Programı')).toBe('Ders Programı');
  });
});
