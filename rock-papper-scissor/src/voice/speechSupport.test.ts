import { describe, expect, it } from 'vitest';
import { normalizeVoicePhrase, supportedVoicePhrases } from './speechSupport';

describe('voice support utilities', () => {
  it('normalizes supported phrases', () => {
    expect(normalizeVoicePhrase('  Start the game!  ')).toBe('start the game');
    expect(normalizeVoicePhrase("Let's play")).toBe("let's play");
    expect(normalizeVoicePhrase('Start game')).toBe('start game');
  });

  it('keeps supported phrases centralized', () => {
    expect(supportedVoicePhrases).toContain('start the game');
    expect(supportedVoicePhrases).toContain('start game');
    expect(supportedVoicePhrases).toContain("let's play");
  });
});
