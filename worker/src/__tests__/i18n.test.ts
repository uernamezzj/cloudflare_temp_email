import { describe, it, expect } from 'vitest';
import i18n from '../i18n';
import en from '../i18n/en';
import zh from '../i18n/zh';

describe('i18n.getMessages', () => {
    it('returns English messages for "en"', () => {
        expect(i18n.getMessages('en')).toBe(en);
    });

    it('returns Chinese messages for "zh"', () => {
        expect(i18n.getMessages('zh')).toBe(zh);
    });

    it('falls back to English for null', () => {
        expect(i18n.getMessages(null)).toBe(en);
    });

    it('falls back to English for undefined', () => {
        expect(i18n.getMessages(undefined)).toBe(en);
    });

    it('falls back to English for unsupported locale', () => {
        expect(i18n.getMessages('fr')).toBe(en);
    });

    it('falls back to English for empty string', () => {
        expect(i18n.getMessages('')).toBe(en);
    });
});

describe('i18n.getMessagesbyContext', () => {
    const createContext = (lang?: string | null, defaultLang?: string) => ({
        get: (key: string) => key === 'lang' ? lang : undefined,
        env: { DEFAULT_LANG: defaultLang },
    }) as unknown as Parameters<typeof i18n.getMessagesbyContext>[0];

    it('returns English when lang is "en"', () => {
        const c = createContext('en');
        expect(i18n.getMessagesbyContext(c)).toBe(en);
    });

    it('returns Chinese when lang is "zh"', () => {
        const c = createContext('zh');
        expect(i18n.getMessagesbyContext(c)).toBe(zh);
    });

    it('falls back to DEFAULT_LANG when lang is not set', () => {
        const c = createContext(null, 'zh');
        expect(i18n.getMessagesbyContext(c)).toBe(zh);
    });

    it('falls back to English when neither lang nor DEFAULT_LANG is set', () => {
        const c = createContext(null, undefined);
        expect(i18n.getMessagesbyContext(c)).toBe(en);
    });

    it('prefers lang over DEFAULT_LANG', () => {
        const c = createContext('en', 'zh');
        expect(i18n.getMessagesbyContext(c)).toBe(en);
    });
});
