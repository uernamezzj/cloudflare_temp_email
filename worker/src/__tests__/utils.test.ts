import { describe, it, expect } from 'vitest';
import {
    getJsonObjectValue,
    getStringValue,
    getSplitStringListValue,
    getBooleanValue,
    getIntValue,
    getStringArray,
    getEnvStringList,
    checkUserPassword,
} from '../utils';

describe('getJsonObjectValue', () => {
    it('returns null for undefined', () => {
        expect(getJsonObjectValue(undefined)).toBeNull();
    });

    it('returns null for null', () => {
        expect(getJsonObjectValue(null)).toBeNull();
    });

    it('returns the object when value is already an object', () => {
        const obj = { a: 1 };
        expect(getJsonObjectValue(obj)).toBe(obj);
    });

    it('parses a valid JSON string', () => {
        expect(getJsonObjectValue('{"key":"value"}')).toEqual({ key: 'value' });
    });

    it('returns null for invalid JSON string', () => {
        expect(getJsonObjectValue('not-json')).toBeNull();
    });

    it('returns null for non-string/non-object types', () => {
        expect(getJsonObjectValue(42)).toBeNull();
        expect(getJsonObjectValue(true)).toBeNull();
    });

    it('parses JSON arrays', () => {
        expect(getJsonObjectValue('[1,2,3]')).toEqual([1, 2, 3]);
    });
});

describe('getStringValue', () => {
    it('returns the string when value is a string', () => {
        expect(getStringValue('hello')).toBe('hello');
    });

    it('returns empty string for non-string types', () => {
        expect(getStringValue(123)).toBe('');
        expect(getStringValue(null)).toBe('');
        expect(getStringValue(undefined)).toBe('');
        expect(getStringValue({})).toBe('');
    });

    it('returns empty string for empty string input', () => {
        expect(getStringValue('')).toBe('');
    });
});

describe('getSplitStringListValue', () => {
    it('splits comma-separated string', () => {
        expect(getSplitStringListValue('a,b,c')).toEqual(['a', 'b', 'c']);
    });

    it('trims whitespace from items', () => {
        expect(getSplitStringListValue(' a , b , c ')).toEqual(['a', 'b', 'c']);
    });

    it('filters out empty items', () => {
        expect(getSplitStringListValue('a,,b,')).toEqual(['a', 'b']);
    });

    it('returns empty array for non-string input', () => {
        expect(getSplitStringListValue(null)).toEqual([]);
        expect(getSplitStringListValue(undefined)).toEqual([]);
    });

    it('supports custom delimiter', () => {
        expect(getSplitStringListValue('a;b;c', ';')).toEqual(['a', 'b', 'c']);
    });

    it('returns single-element array for string with no delimiter', () => {
        expect(getSplitStringListValue('single')).toEqual(['single']);
    });
});

describe('getBooleanValue', () => {
    it('returns true for boolean true', () => {
        expect(getBooleanValue(true)).toBe(true);
    });

    it('returns false for boolean false', () => {
        expect(getBooleanValue(false)).toBe(false);
    });

    it('returns true for string "true"', () => {
        expect(getBooleanValue('true')).toBe(true);
    });

    it('returns false for string "false"', () => {
        expect(getBooleanValue('false')).toBe(false);
    });

    it('returns false for other string values', () => {
        expect(getBooleanValue('yes')).toBe(false);
        expect(getBooleanValue('1')).toBe(false);
    });

    it('returns false for non-boolean/non-string types', () => {
        expect(getBooleanValue(1)).toBe(false);
        expect(getBooleanValue(null)).toBe(false);
        expect(getBooleanValue(undefined)).toBe(false);
    });
});

describe('getIntValue', () => {
    it('returns number when value is a number', () => {
        expect(getIntValue(42)).toBe(42);
    });

    it('parses string to integer', () => {
        expect(getIntValue('10')).toBe(10);
    });

    it('returns NaN for non-parseable string (parseInt behavior)', () => {
        expect(getIntValue('abc', 5)).toBeNaN();
    });

    it('returns default value for null/undefined', () => {
        expect(getIntValue(null, 7)).toBe(7);
        expect(getIntValue(undefined, 3)).toBe(3);
    });

    it('uses 0 as default when not specified', () => {
        expect(getIntValue(null)).toBe(0);
    });

    it('returns 0 for number 0', () => {
        expect(getIntValue(0)).toBe(0);
    });

    it('parses negative integer strings', () => {
        expect(getIntValue('-5')).toBe(-5);
    });
});

describe('getStringArray', () => {
    it('returns the array when value is already an array', () => {
        expect(getStringArray(['a', 'b'])).toEqual(['a', 'b']);
    });

    it('parses JSON string to array', () => {
        expect(getStringArray('["x","y"]')).toEqual(['x', 'y']);
    });

    it('returns empty array for null', () => {
        expect(getStringArray(null)).toEqual([]);
    });

    it('returns empty array for undefined', () => {
        expect(getStringArray(undefined)).toEqual([]);
    });

    it('returns empty array for invalid JSON string', () => {
        expect(getStringArray('not-json')).toEqual([]);
    });

    it('returns empty array for empty string', () => {
        expect(getStringArray('')).toEqual([]);
    });
});

describe('getEnvStringList', () => {
    it('returns the array when value is already an array', () => {
        expect(getEnvStringList(['a', 'b'])).toEqual(['a', 'b']);
    });

    it('filters empty strings from array', () => {
        expect(getEnvStringList(['a', '', 'b'])).toEqual(['a', 'b']);
    });

    it('parses JSON string to array and filters empties', () => {
        expect(getEnvStringList('["x","","y"]')).toEqual(['x', 'y']);
    });

    it('returns empty array for undefined', () => {
        expect(getEnvStringList(undefined)).toEqual([]);
    });

    it('returns empty array for invalid JSON string', () => {
        expect(getEnvStringList('invalid')).toEqual([]);
    });
});

describe('checkUserPassword', () => {
    it('returns true for valid password', () => {
        expect(checkUserPassword('validpass')).toBe(true);
    });

    it('throws for empty password', () => {
        expect(() => checkUserPassword('')).toThrow('Invalid password');
    });

    it('throws for password longer than 100 characters', () => {
        const longPw = 'a'.repeat(101);
        expect(() => checkUserPassword(longPw)).toThrow('Invalid password');
    });

    it('accepts password with exactly 1 character', () => {
        expect(checkUserPassword('x')).toBe(true);
    });

    it('accepts password with exactly 100 characters', () => {
        expect(checkUserPassword('a'.repeat(100))).toBe(true);
    });
});
