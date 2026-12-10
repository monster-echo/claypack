#import <Foundation/Foundation.h>

NS_ASSUME_NONNULL_BEGIN

/**
 * ClayPack Native iOS AdMob (Rewarded Video ONLY) + Firebase Analytics + ATT Bridge.
 * Bundle ID: tech.zhongbei.claypack
 * AdMob App ID: ca-app-pub-2271052258925299~2730293357
 * Rewarded Unit ID: ca-app-pub-2271052258925299/6941001105
 */
@interface AdMobBridge : NSObject

+ (void)configureAtLaunch;
+ (void)requestTrackingAuthorizationIfNeeded;
+ (void)showRewardedAd:(NSString *)placement;
+ (void)logAnalyticsEvent:(NSString *)eventName paramsJson:(NSString *)paramsJson;

@end

NS_ASSUME_NONNULL_END
