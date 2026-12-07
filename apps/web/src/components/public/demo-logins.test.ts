import { describe, expect, it } from 'vitest';
import { isDemoHost } from './demo-logins';

describe('isDemoHost', () => {
  it('is true only on the demo deployment', () => {
    expect(isDemoHost('labworkforce.online')).toBe(true);
    expect(isDemoHost('www.labworkforce.online')).toBe(true);
    expect(isDemoHost('LabWorkforce.Online')).toBe(true);
  });

  it('is false everywhere else', () => {
    expect(isDemoHost('localhost')).toBe(false);
    expect(isDemoHost('example.org')).toBe(false);
    expect(isDemoHost('labworkforce.online.example.org')).toBe(false);
    expect(isDemoHost('uat.labworkforce.online')).toBe(false);
  });
});
