import { describe, it, expect } from 'vitest';
import {
    UserSettings,
    GeoData,
    WebhookSettings,
    AddressCreationSettings,
    AdminWebhookSettings,
    UserInfo,
} from '../models';

describe('UserSettings', () => {
    it('creates with default values when data is null', () => {
        const settings = new UserSettings(null);
        expect(settings.enable).toBeUndefined();
        expect(settings.enableMailVerify).toBeUndefined();
        expect(settings.verifyMailSender).toBeUndefined();
        expect(settings.maxAddressCount).toBe(5);
    });

    it('creates with default values when data is undefined', () => {
        const settings = new UserSettings(undefined);
        expect(settings.maxAddressCount).toBe(5);
    });

    it('uses provided maxAddressCount when valid', () => {
        const settings = new UserSettings({ maxAddressCount: 10 } as UserSettings);
        expect(settings.maxAddressCount).toBe(10);
    });

    it('defaults maxAddressCount to 5 for negative values', () => {
        const settings = new UserSettings({ maxAddressCount: -1 } as UserSettings);
        expect(settings.maxAddressCount).toBe(5);
    });

    it('accepts 0 as maxAddressCount', () => {
        const settings = new UserSettings({ maxAddressCount: 0 } as UserSettings);
        expect(settings.maxAddressCount).toBe(0);
    });

    it('preserves all provided fields', () => {
        const data = {
            enable: true,
            enableMailVerify: true,
            verifyMailSender: 'noreply@example.com',
            enableMailAllowList: true,
            mailAllowList: ['user@example.com'],
            maxAddressCount: 20,
            enableEmailCheckRegex: true,
            emailCheckRegex: '^[a-z]+$',
        } as UserSettings;
        const settings = new UserSettings(data);
        expect(settings.enable).toBe(true);
        expect(settings.enableMailVerify).toBe(true);
        expect(settings.verifyMailSender).toBe('noreply@example.com');
        expect(settings.enableMailAllowList).toBe(true);
        expect(settings.mailAllowList).toEqual(['user@example.com']);
        expect(settings.maxAddressCount).toBe(20);
        expect(settings.enableEmailCheckRegex).toBe(true);
        expect(settings.emailCheckRegex).toBe('^[a-z]+$');
    });

    it('defaults maxAddressCount to 5 for non-number type', () => {
        const settings = new UserSettings({ maxAddressCount: 'invalid' } as unknown as UserSettings);
        expect(settings.maxAddressCount).toBe(5);
    });
});

describe('GeoData', () => {
    it('creates with "unknown" ip when ip is null', () => {
        const geo = new GeoData(null, null);
        expect(geo.ip).toBe('unknown');
        expect(geo.country).toBeUndefined();
        expect(geo.city).toBeUndefined();
    });

    it('creates with provided ip and data', () => {
        const geo = new GeoData('1.2.3.4', {
            country: 'US',
            city: 'San Francisco',
            timezone: 'America/Los_Angeles',
        } as GeoData);
        expect(geo.ip).toBe('1.2.3.4');
        expect(geo.country).toBe('US');
        expect(geo.city).toBe('San Francisco');
        expect(geo.timezone).toBe('America/Los_Angeles');
    });

    it('handles undefined data', () => {
        const geo = new GeoData('5.6.7.8', undefined);
        expect(geo.ip).toBe('5.6.7.8');
        expect(geo.country).toBeUndefined();
    });
});

describe('WebhookSettings', () => {
    it('creates with expected defaults', () => {
        const ws = new WebhookSettings();
        expect(ws.enabled).toBe(false);
        expect(ws.url).toBe('');
        expect(ws.method).toBe('POST');
        expect(JSON.parse(ws.headers)).toEqual({ 'Content-Type': 'application/json' });
        const body = JSON.parse(ws.body);
        expect(body.from).toBe('${from}');
        expect(body.to).toBe('${to}');
        expect(body.subject).toBe('${subject}');
    });
});

describe('AddressCreationSettings', () => {
    it('creates with undefined enableSubdomainMatch when data is null', () => {
        const settings = new AddressCreationSettings(null);
        expect(settings.enableSubdomainMatch).toBeUndefined();
    });

    it('preserves enableSubdomainMatch value', () => {
        const settings = new AddressCreationSettings({ enableSubdomainMatch: true } as AddressCreationSettings);
        expect(settings.enableSubdomainMatch).toBe(true);
    });
});

describe('AdminWebhookSettings', () => {
    it('creates with provided values', () => {
        const s = new AdminWebhookSettings(true, ['domain.com']);
        expect(s.enableAllowList).toBe(true);
        expect(s.allowList).toEqual(['domain.com']);
    });
});

describe('UserInfo', () => {
    it('creates with geoData and userEmail', () => {
        const geo = new GeoData('1.2.3.4', null);
        const info = new UserInfo(geo, 'user@example.com');
        expect(info.geoData.ip).toBe('1.2.3.4');
        expect(info.userEmail).toBe('user@example.com');
    });
});
