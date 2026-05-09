import { describe, it, expect, vi } from 'vitest';
import { handler } from './calculateRunRateHandler.js';
import * as netRunRateLib from '../libs/netRunRate.js';
import { MatchType } from '../types.js';

describe('calculateRunRateHandler Integration', () => {
  it('should correctly delegate to calculateNetRunRate and return results', async () => {
    const spy = vi.spyOn(netRunRateLib, 'calculateNetRunRate');
    const event = [{
      matchType: MatchType.T20,
      teamA: { runs: 100, overs: 20, wickets: 0 },
      teamB: { runs: 100, overs: 20, wickets: 0 }
    }];

    const result = await handler(event, {} as any, () => {});

    expect(spy).toHaveBeenCalledWith(event);
    expect(result).toEqual({ teamA: 0, teamB: 0 });
    
    spy.mockRestore();
  });
});
