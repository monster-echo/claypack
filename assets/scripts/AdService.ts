import { RewardedAdService } from './shared/RewardedAdService';
import { AnalyticsService } from './AnalyticsService';

/**
 * Production AdMob configuration for ClayPack (tech.zhongbei.claypack).
 * Workspace Policy: Rewarded video ONLY. No interstitials, no banners, no IAP.
 */
export const ADMOB_CONFIG = {
    iosAppId: 'ca-app-pub-2271052258925299~2730293357',
    iosRewardedUnitId: 'ca-app-pub-2271052258925299/6941001105',
    androidAppId: 'ca-app-pub-2271052258925299~3113436738',
    androidRewardedUnitId: 'ca-app-pub-2271052258925299/8738840490',
    wxRewardedUnitId: 'adunit-claypack-rewarded',
} as const;

export class AdService {
    private static _initialized = false;

    public static init(): void {
        if (this._initialized) return;
        this._initialized = true;
        RewardedAdService.init({
            iosAdUnitId: ADMOB_CONFIG.iosRewardedUnitId,
            androidAdUnitId: ADMOB_CONFIG.androidRewardedUnitId,
            wxAdUnitId: ADMOB_CONFIG.wxRewardedUnitId,
            iosBridgeClass: 'AdMobBridge',
            androidBridgeClass: 'com/claypack/bridge/AdMobBridge',
            timeoutMs: 25000,
            webMockGrantReward: true,
        });
    }

    public static async showRewardedVideo(placement: string): Promise<boolean> {
        this.init();
        AnalyticsService.logEvent('ad_rewarded_request', { placement });
        const result = await RewardedAdService.show(placement);
        AnalyticsService.logEvent('ad_rewarded_result', {
            placement,
            rewarded: result.rewarded,
            reason: result.reason || 'unknown',
        });
        return result.rewarded;
    }
}
