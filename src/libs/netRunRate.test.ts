import { describe, it, expect } from 'vitest';
import { calculateNetRunRate } from './netRunRate.js';
import { MatchType, MatchResult } from '../types.js';

describe('netRunRate Library', () => {
  describe('calculateNetRunRate', () => {
    it.each([
      {
        description: 'Standard T20: Team A scores higher at same overs',
        matchType: MatchType.T20,
        teamA: { runs: 200, overs: 20, wickets: 5 },
        teamB: { runs: 180, overs: 20, wickets: 8 },
        expectedA: 1.0,
        expectedB: -1.0
      },
      {
        description: 'Team A All Out: Should use full 20 overs for rate calculation',
        matchType: MatchType.T20,
        teamA: { runs: 100, overs: 15.2, wickets: 10 },
        teamB: { runs: 150, overs: 20, wickets: 5 },
        expectedA: -2.5,
        expectedB: 2.5
      },
      {
        description: 'Standard ODI: Team B All Out (uses full 50 overs)',
        matchType: MatchType.ODI,
        teamA: { runs: 300, overs: 50, wickets: 2 },
        teamB: { runs: 200, overs: 42, wickets: 10 },
        expectedA: 2.0,
        expectedB: -2.0
      }
    ])('$description', ({ matchType, teamA, teamB, expectedA, expectedB }) => {
      const matches: MatchResult[] = [{ matchType, teamA, teamB }];
      const result = calculateNetRunRate(matches);
      
      expect(result.teamA).toBeCloseTo(expectedA);
      expect(result.teamB).toBeCloseTo(expectedB);
    });

    it('should aggregate multiple matches correctly', () => {
      const matches: MatchResult[] = [
        {
          matchType: MatchType.T20,
          teamA: { runs: 160, overs: 20, wickets: 5 },
          teamB: { runs: 160, overs: 20, wickets: 5 }
        },
        {
          matchType: MatchType.T20,
          teamA: { runs: 200, overs: 20, wickets: 5 },
          teamB: { runs: 100, overs: 20, wickets: 10 }
        }
      ];

      const result = calculateNetRunRate(matches);
      expect(result.teamA).toBe(2.5);
      expect(result.teamB).toBe(-2.5);
    });
  });
});
