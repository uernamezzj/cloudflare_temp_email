import { describe, it, expect } from 'vitest';
import {
    compressText,
    decompressBlob,
    resolveRawEmail,
    resolveRawEmailRow,
    resolveRawEmailList,
} from '../gzip';

describe('compressText / decompressBlob', () => {
    it('round-trips a simple string', async () => {
        const input = 'Hello, world!';
        const compressed = await compressText(input);
        expect(compressed).toBeInstanceOf(ArrayBuffer);
        expect(compressed.byteLength).toBeGreaterThan(0);
        const decompressed = await decompressBlob(compressed);
        expect(decompressed).toBe(input);
    });

    it('round-trips an empty string', async () => {
        const compressed = await compressText('');
        const decompressed = await decompressBlob(compressed);
        expect(decompressed).toBe('');
    });

    it('round-trips multi-line Unicode content', async () => {
        const input = '你好世界\nこんにちは\n🌍🌎🌏';
        const compressed = await compressText(input);
        const decompressed = await decompressBlob(compressed);
        expect(decompressed).toBe(input);
    });

    it('produces output smaller than large repeated input', async () => {
        const input = 'a'.repeat(10000);
        const compressed = await compressText(input);
        expect(compressed.byteLength).toBeLessThan(input.length);
    });
});

describe('resolveRawEmail', () => {
    it('returns raw field when raw_blob is absent', async () => {
        const row = { id: 1, raw: 'raw text content' };
        expect(await resolveRawEmail(row)).toBe('raw text content');
    });

    it('returns empty string when both raw and raw_blob are absent', async () => {
        const row = { id: 1 };
        expect(await resolveRawEmail(row)).toBe('');
    });

    it('decompresses raw_blob when present', async () => {
        const original = 'compressed email body';
        const compressed = await compressText(original);
        const blobArray = Array.from(new Uint8Array(compressed));
        const row = { id: 1, raw_blob: blobArray, raw: 'fallback' };
        expect(await resolveRawEmail(row)).toBe(original);
    });

    it('falls back to raw when raw_blob decompression fails', async () => {
        const row = { id: 1, raw_blob: [0, 1, 2, 3], raw: 'fallback raw' };
        expect(await resolveRawEmail(row)).toBe('fallback raw');
    });
});

describe('resolveRawEmailRow', () => {
    it('strips raw_blob and sets raw to decompressed content', async () => {
        const original = 'email body';
        const compressed = await compressText(original);
        const blobArray = Array.from(new Uint8Array(compressed));
        const row = { id: 42, raw_blob: blobArray, message_id: 'msg1' };
        const resolved = await resolveRawEmailRow(row);
        expect(resolved.raw).toBe(original);
        expect(resolved.raw_blob).toBeUndefined();
        expect(resolved.id).toBe(42);
        expect(resolved.message_id).toBe('msg1');
    });

    it('works with plaintext row (no blob)', async () => {
        const row = { id: 1, raw: 'plain text' };
        const resolved = await resolveRawEmailRow(row);
        expect(resolved.raw).toBe('plain text');
    });
});

describe('resolveRawEmailList', () => {
    it('resolves a list of rows', async () => {
        const original1 = 'email 1';
        const original2 = 'email 2';
        const compressed1 = await compressText(original1);
        const compressed2 = await compressText(original2);
        const rows = [
            { id: 1, raw_blob: Array.from(new Uint8Array(compressed1)) },
            { id: 2, raw: original2 },
        ];
        const resolved = await resolveRawEmailList(rows);
        expect(resolved).toHaveLength(2);
        expect(resolved[0].raw).toBe(original1);
        expect(resolved[1].raw).toBe(original2);
    });

    it('returns empty array for empty input', async () => {
        expect(await resolveRawEmailList([])).toEqual([]);
    });
});
