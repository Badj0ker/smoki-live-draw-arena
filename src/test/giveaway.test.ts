import { describe, expect, it } from 'vitest';
import { clampDuration, eligibleNames, chooseWinners } from '../lib/giveaway';
describe('giveaway rules', () => {
  it('limits duration to 350 minutes', () => { expect(clampDuration(500)).toBe(350); expect(clampDuration(0)).toBe(1); });
  it('excludes usernames case-insensitively', () => { expect(eligibleNames(['Smoki', 'MoonRider', 'moonrider'], ['SMOKI'])).toEqual(['moonrider']); });
  it('draws unique winners and never more than entrants', () => { const result = chooseWinners(['A', 'B', 'C'], 5, () => 0.5); expect(result.length).toBe(3); expect(new Set(result).size).toBe(3); });
});
