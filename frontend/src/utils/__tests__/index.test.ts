// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { getRouterPathWithLang, utcToLocalDate } from '../index';

describe('getRouterPathWithLang', () => {
    it('returns path unchanged for "zh" locale', () => {
        expect(getRouterPathWithLang('/settings', 'zh')).toBe('/settings');
    });

    it('returns path unchanged for empty locale', () => {
        expect(getRouterPathWithLang('/settings', '')).toBe('/settings');
    });

    it('prepends locale prefix for non-zh locale', () => {
        expect(getRouterPathWithLang('/settings', 'en')).toBe('/en/settings');
    });

    it('prepends locale prefix for "fr"', () => {
        expect(getRouterPathWithLang('/dashboard', 'fr')).toBe('/fr/dashboard');
    });

    it('handles root path', () => {
        expect(getRouterPathWithLang('/', 'en')).toBe('/en/');
    });

    it('handles nested path', () => {
        expect(getRouterPathWithLang('/user/profile', 'ja')).toBe('/ja/user/profile');
    });
});

describe('utcToLocalDate', () => {
    it('returns UTC date string when useUTCDate is true', () => {
        const result = utcToLocalDate('2024-01-15 10:30:00', true);
        expect(result).toBe('2024-01-15 10:30:00 UTC');
    });

    it('converts to locale string when useUTCDate is false', () => {
        const result = utcToLocalDate('2024-01-15 10:30:00', false);
        // Should not contain "UTC" suffix (locale format varies by env)
        expect(result).not.toBe('2024-01-15 10:30:00 UTC');
        expect(result.length).toBeGreaterThan(0);
    });

    it('returns UTC string for invalid date when useUTCDate is false', () => {
        const result = utcToLocalDate('not-a-date', false);
        expect(result).toBe('not-a-date UTC');
    });

    it('handles empty string gracefully', () => {
        const result = utcToLocalDate('', true);
        expect(result).toBe(' UTC');
    });
});
