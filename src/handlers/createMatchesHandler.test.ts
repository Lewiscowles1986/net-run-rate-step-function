import { describe, it, expect, vi } from 'vitest';
import { handler } from './createMatchesHandler.js';
import * as matchesLib from '../libs/matches.js';
import { MatchType } from '../types.js';

describe('createMatchesHandler Integration', () => {
  it('should correctly delegate to generateMatches and return results', async () => {
    const spy = vi.spyOn(matchesLib, 'generateMatches');
    const event = {
      teamA: 'India',
      teamB: 'Australia',
      matchType: MatchType.T20,
      numMatches: 3
    };

    const result = await handler(event, {} as any, () => {});

    expect(spy).toHaveBeenCalledWith(3, MatchType.T20);
    expect(result).toHaveLength(3);
    
    spy.mockRestore();
  });
});
