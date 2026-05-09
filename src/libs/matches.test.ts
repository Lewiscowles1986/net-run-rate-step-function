import { describe, it, expect } from 'vitest';
import { generateMatches } from './matches.js';
import { MatchType } from '../types.js';

describe('matches Library', () => {
  describe('generateMatches', () => {
    it('should generate the requested number of matches', () => {
      const results = generateMatches(5, MatchType.T20);
      expect(results).toHaveLength(5);
    });

    describe('Match Data Validation', () => {
      it.each([
        { type: MatchType.T20, minOvers: 10, maxOvers: 20 },
        { type: MatchType.ODI, minOvers: 30, maxOvers: 50 },
      ])('should generate valid $type match data', ({ type, minOvers, maxOvers }) => {
        const results = generateMatches(1, type);
        const match = results[0];

        expect(match.matchType).toBe(type);
        
        // Validate Team A
        expect(match.teamA.runs).toBeGreaterThanOrEqual(50);
        expect(match.teamA.runs).toBeLessThanOrEqual(250);
        expect(match.teamA.wickets).toBeGreaterThanOrEqual(0);
        expect(match.teamA.wickets).toBeLessThanOrEqual(10);
        expect(match.teamA.overs).toBeGreaterThanOrEqual(minOvers);
        expect(match.teamA.overs).toBeLessThanOrEqual(maxOvers);

        // Validate Team B
        expect(match.teamB.runs).toBeGreaterThanOrEqual(50);
        expect(match.teamB.runs).toBeLessThanOrEqual(250);
        expect(match.teamB.wickets).toBeGreaterThanOrEqual(0);
        expect(match.teamB.wickets).toBeLessThanOrEqual(10);
        expect(match.teamB.overs).toBeGreaterThanOrEqual(minOvers);
        expect(match.teamB.overs).toBeLessThanOrEqual(maxOvers);
      });
    });

    it('should throw an error for unsupported match types', () => {
      expect(() => generateMatches(1, 'TEST' as any)).toThrow('Unsupported match type.');
    });
  });
});
