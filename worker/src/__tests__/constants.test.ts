import { describe, it, expect } from 'vitest';
import { CONSTANTS } from '../constants';

describe('CONSTANTS', () => {
    it('has a VERSION field starting with "v"', () => {
        expect(CONSTANTS.VERSION).toMatch(/^v\d+\.\d+\.\d+$/);
    });

    it('has expected DB settings keys', () => {
        expect(CONSTANTS.ADDRESS_BLOCK_LIST_KEY).toBe('address_block_list');
        expect(CONSTANTS.SEND_BLOCK_LIST_KEY).toBe('send_block_list');
        expect(CONSTANTS.AUTO_CLEANUP_KEY).toBe('auto_cleanup');
        expect(CONSTANTS.USER_SETTINGS_KEY).toBe('user_settings');
        expect(CONSTANTS.ADDRESS_CREATION_SETTINGS_KEY).toBe('address_creation_settings');
        expect(CONSTANTS.OAUTH2_SETTINGS_KEY).toBe('oauth2_settings');
        expect(CONSTANTS.ROLE_ADDRESS_CONFIG_KEY).toBe('role_address_config');
    });

    it('has expected KV key prefixes', () => {
        expect(CONSTANTS.TG_KV_PREFIX).toBe('temp-mail-telegram');
        expect(CONSTANTS.TG_KV_SETTINGS_KEY).toBe('temp-mail-telegram-settings');
        expect(CONSTANTS.EMAIL_KV_BLACK_LIST).toBe('temp-mail-email-black-list');
        expect(CONSTANTS.SEND_MAIL_LIMIT_COUNT_KEY_PREFIX).toBe('send_mail_limit_count:');
        expect(CONSTANTS.SEND_MAIL_LIMIT_CONFIG_KEY).toBe('send_mail_limit_config');
    });

    it('has a DB_VERSION field', () => {
        expect(CONSTANTS.DB_VERSION).toMatch(/^v\d+\.\d+\.\d+$/);
    });
});
