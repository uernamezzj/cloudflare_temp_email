import { describe, it, expect } from 'vitest';
import {
    validateSendMailLimitConfig,
    getSendMailLimitConfigToSave,
} from '../mails_api/send_mail_limit_utils';

describe('validateSendMailLimitConfig', () => {
    it('returns true for a valid config with both limits enabled', () => {
        expect(validateSendMailLimitConfig({
            dailyEnabled: true,
            monthlyEnabled: true,
            dailyLimit: 100,
            monthlyLimit: 3000,
        })).toBe(true);
    });

    it('returns true for config with limits disabled', () => {
        expect(validateSendMailLimitConfig({
            dailyEnabled: false,
            monthlyEnabled: false,
        })).toBe(true);
    });

    it('returns true for -1 (unlimited) limit values', () => {
        expect(validateSendMailLimitConfig({
            dailyEnabled: true,
            monthlyEnabled: true,
            dailyLimit: -1,
            monthlyLimit: -1,
        })).toBe(true);
    });

    it('returns true for 0 limit values', () => {
        expect(validateSendMailLimitConfig({
            dailyEnabled: true,
            monthlyEnabled: true,
            dailyLimit: 0,
            monthlyLimit: 0,
        })).toBe(true);
    });

    it('returns false for null input', () => {
        expect(validateSendMailLimitConfig(null)).toBe(false);
    });

    it('returns false for non-object input', () => {
        expect(validateSendMailLimitConfig('string')).toBe(false);
        expect(validateSendMailLimitConfig(42)).toBe(false);
    });

    it('returns false for array input', () => {
        expect(validateSendMailLimitConfig([])).toBe(false);
    });

    it('returns false when dailyEnabled is not boolean', () => {
        expect(validateSendMailLimitConfig({
            dailyEnabled: 'true',
            monthlyEnabled: false,
        })).toBe(false);
    });

    it('returns false when monthlyEnabled is not boolean', () => {
        expect(validateSendMailLimitConfig({
            dailyEnabled: false,
            monthlyEnabled: 1,
        })).toBe(false);
    });

    it('returns false for negative limit below -1', () => {
        expect(validateSendMailLimitConfig({
            dailyEnabled: true,
            monthlyEnabled: false,
            dailyLimit: -2,
        })).toBe(false);
    });

    it('returns false for non-integer limit', () => {
        expect(validateSendMailLimitConfig({
            dailyEnabled: true,
            monthlyEnabled: false,
            dailyLimit: 1.5,
        })).toBe(false);
    });
});

describe('getSendMailLimitConfigToSave', () => {
    it('returns config with limits when both enabled', () => {
        const result = getSendMailLimitConfigToSave({
            dailyEnabled: true,
            monthlyEnabled: true,
            dailyLimit: 100,
            monthlyLimit: 3000,
        });
        expect(result).toEqual({
            dailyEnabled: true,
            monthlyEnabled: true,
            dailyLimit: 100,
            monthlyLimit: 3000,
        });
    });

    it('nullifies limits when disabled', () => {
        const result = getSendMailLimitConfigToSave({
            dailyEnabled: false,
            monthlyEnabled: false,
            dailyLimit: 100,
            monthlyLimit: 3000,
        });
        expect(result).toEqual({
            dailyEnabled: false,
            monthlyEnabled: false,
            dailyLimit: null,
            monthlyLimit: null,
        });
    });

    it('returns null for invalid input', () => {
        expect(getSendMailLimitConfigToSave(null)).toBeNull();
        expect(getSendMailLimitConfigToSave('invalid')).toBeNull();
    });

    it('keeps daily limit but nullifies monthly when monthly disabled', () => {
        const result = getSendMailLimitConfigToSave({
            dailyEnabled: true,
            monthlyEnabled: false,
            dailyLimit: 50,
            monthlyLimit: 1000,
        });
        expect(result).toEqual({
            dailyEnabled: true,
            monthlyEnabled: false,
            dailyLimit: 50,
            monthlyLimit: null,
        });
    });

    it('preserves unlimited (-1) value', () => {
        const result = getSendMailLimitConfigToSave({
            dailyEnabled: true,
            monthlyEnabled: true,
            dailyLimit: -1,
            monthlyLimit: -1,
        });
        expect(result).toEqual({
            dailyEnabled: true,
            monthlyEnabled: true,
            dailyLimit: -1,
            monthlyLimit: -1,
        });
    });
});
