import { Context } from 'hono';
import { cleanup } from './common'
import { CONSTANTS } from './constants'
import { getJsonSetting } from './utils';
import { CleanupSettings } from './models';
import { executeCustomSqlCleanup } from './admin_api/cleanup_api';

export async function scheduled(event: ScheduledEvent, env: Bindings, ctx: any) {
    console.log("Scheduled event: ", event);
    const autoCleanupSetting = await getJsonSetting<CleanupSettings>(
        { env: env, } as Context<HonoCustomType>,
        CONSTANTS.AUTO_CLEANUP_KEY
    );
    if (!autoCleanupSetting) {
        console.log("No auto cleanup settings found, skipping cleanup.");
        return;
    }
    console.log("autoCleanupSetting:", JSON.stringify(autoCleanupSetting));
    const cleanupTasks: { type: string; days: number | undefined }[] = [];
    if (autoCleanupSetting.enableMailsAutoCleanup) {
        cleanupTasks.push({ type: "mails", days: autoCleanupSetting.cleanMailsDays });
    }
    if (autoCleanupSetting.enableUnknowMailsAutoCleanup) {
        cleanupTasks.push({ type: "mails_unknow", days: autoCleanupSetting.cleanUnknowMailsDays });
    }
    if (autoCleanupSetting.enableSendBoxAutoCleanup) {
        cleanupTasks.push({ type: "sendbox", days: autoCleanupSetting.cleanSendBoxDays });
    }
    if (autoCleanupSetting.enableInactiveAddressAutoCleanup) {
        cleanupTasks.push({ type: "inactiveAddress", days: autoCleanupSetting.cleanInactiveAddressDays });
    }
    if (autoCleanupSetting.enableAddressAutoCleanup) {
        cleanupTasks.push({ type: "addressCreated", days: autoCleanupSetting.cleanAddressDays });
    }
    if (autoCleanupSetting.enableUnboundAddressAutoCleanup) {
        cleanupTasks.push({ type: "unboundAddress", days: autoCleanupSetting.cleanUnboundAddressDays });
    }
    if (autoCleanupSetting.enableEmptyAddressAutoCleanup) {
        cleanupTasks.push({ type: "emptyAddress", days: autoCleanupSetting.cleanEmptyAddressDays });
    }
    for (const task of cleanupTasks) {
        try {
            await cleanup(
                { env: env, } as Context<HonoCustomType>,
                task.type,
                task.days
            );
        } catch (error) {
            console.error(`Scheduled cleanup [${task.type}] failed:`, error);
        }
    }
    // Execute custom SQL cleanup tasks
    if (autoCleanupSetting.customSqlCleanupList && autoCleanupSetting.customSqlCleanupList.length > 0) {
        for (const customSql of autoCleanupSetting.customSqlCleanupList) {
            if (customSql.enabled && customSql.sql) {
                const result = await executeCustomSqlCleanup(
                    { env: env, } as Context<HonoCustomType>,
                    customSql
                );
                if (!result.success) {
                    console.error(`Custom SQL cleanup [${customSql.name}] failed: ${result.error}`);
                }
            }
        }
    }
}
