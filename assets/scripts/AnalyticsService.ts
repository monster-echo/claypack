import { native, sys } from 'cc';

/**
 * Lightweight Firebase Analytics / Crashlytics native bridge.
 * On Web / Mini Game, safely no-ops without throwing.
 */
export class AnalyticsService {
    public static logEvent(eventName: string, params: Record<string, string | number | boolean> = {}): void {
        if (!sys.isNative) return;
        try {
            const payload = JSON.stringify(params);
            if (sys.os === sys.OS.IOS) {
                native.reflection.callStaticMethod('AdMobBridge', 'logAnalyticsEvent:paramsJson:', eventName, payload);
            } else if (sys.os === sys.OS.ANDROID) {
                native.reflection.callStaticMethod(
                    'com/claypack/bridge/AdMobBridge',
                    'logAnalyticsEvent',
                    '(Ljava/lang/String;Ljava/lang/String;)V',
                    eventName,
                    payload,
                );
            }
        } catch {
            // Ignore when running before native bridge is attached
        }
    }
}
