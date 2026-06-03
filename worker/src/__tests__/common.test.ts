import { describe, it, expect } from 'vitest';
import { generateRandomPassword, isSendMailBindingEnabled } from '../common';

describe('generateRandomPassword', () => {
    it('returns a string of length 8', () => {
        const pw = generateRandomPassword();
        expect(pw).toHaveLength(8);
    });

    it('contains only lowercase letters and digits', () => {
        for (let i = 0; i < 20; i++) {
            const pw = generateRandomPassword();
            expect(pw).toMatch(/^[a-z0-9]{8}$/);
        }
    });

    it('generates different passwords across calls', () => {
        const passwords = new Set<string>();
        for (let i = 0; i < 50; i++) {
            passwords.add(generateRandomPassword());
        }
        expect(passwords.size).toBeGreaterThan(1);
    });
});

describe('isSendMailBindingEnabled', () => {
    const createContext = (env: Record<string, unknown>) =>
        ({ env } as unknown as Parameters<typeof isSendMailBindingEnabled>[0]);

    it('returns false when SEND_MAIL binding is absent', () => {
        const c = createContext({});
        expect(isSendMailBindingEnabled(c, 'example.com')).toBe(false);
    });

    it('returns true when SEND_MAIL is present and no SEND_MAIL_DOMAINS', () => {
        const c = createContext({ SEND_MAIL: {} });
        expect(isSendMailBindingEnabled(c, 'example.com')).toBe(true);
    });

    it('returns true when domain is in SEND_MAIL_DOMAINS', () => {
        const c = createContext({
            SEND_MAIL: {},
            SEND_MAIL_DOMAINS: ['example.com', 'other.com'],
        });
        expect(isSendMailBindingEnabled(c, 'example.com')).toBe(true);
    });

    it('returns false when domain is not in SEND_MAIL_DOMAINS', () => {
        const c = createContext({
            SEND_MAIL: {},
            SEND_MAIL_DOMAINS: ['other.com'],
        });
        expect(isSendMailBindingEnabled(c, 'example.com')).toBe(false);
    });

    it('normalizes domain case for comparison', () => {
        const c = createContext({
            SEND_MAIL: {},
            SEND_MAIL_DOMAINS: ['EXAMPLE.COM'],
        });
        expect(isSendMailBindingEnabled(c, 'example.com')).toBe(true);
    });

    it('trims whitespace from domain for comparison', () => {
        const c = createContext({
            SEND_MAIL: {},
            SEND_MAIL_DOMAINS: [' example.com '],
        });
        expect(isSendMailBindingEnabled(c, 'example.com')).toBe(true);
    });
});
