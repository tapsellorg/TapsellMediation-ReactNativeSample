import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Button, View } from 'react-native';
import { AdKeys } from '../../Constants';
import { styles } from './styles';
import { useAdProvider } from '../../ad/AdProvider';
import { LogText } from '../../components';
import { NativeAdView } from './NativeAdView';

const NativeScreen = () => {
  const {
    requestNativeAdCallBack,
    showNativeAdCallBack,
    destroyNativeAdCallBack,
    clickNativeAdCallBack,
    logMessage,
  } = useAdProvider();
  const [ad, setAd] = useState<string | null>(null);
  const [shownAd, setShownAd] = useState<string | null>(null);
  const adsRef = useRef<string[]>([]);

  const destroyAd = useCallback(
    (adId: string) => {
      destroyNativeAdCallBack(adId);
    },
    [destroyNativeAdCallBack],
  );

  useEffect(() => {
    return () => {
      adsRef.current.forEach(adId => {
        destroyAd(adId);
      });
    };
  }, [destroyAd]);

  return (
    <View style={styles.container}>
      <Button
        title="Request Ad"
        onPress={async () => {
          try {
            const adId = await requestNativeAdCallBack(AdKeys.LegacyKeys.NATIVE);
            adsRef.current = [adId, ...adsRef.current];
            setAd(adId);
          } catch {}
        }}
      />
      <Button
        title="Show Ad"
        onPress={() => {
          if (ad) {
            if (shownAd && shownAd !== ad) {
              destroyAd(shownAd);
            }
            setShownAd(ad);
          }
        }}
      />
      {shownAd && (
        <View style={styles.adContainer}>
          <NativeAdView
            adId={shownAd}
            showNativeAdCallBack={showNativeAdCallBack}
            clickNativeAdCallBack={clickNativeAdCallBack}
            onAdImpression={() => {
              console.log('onAdImpression');
            }}
            onAdClicked={() => {
              console.log('onAdClicked');
            }}
            onAdFailed={(error: string) => {
              console.log('onAdFailed', error);
            }}
          />
        </View>
      )}
      <LogText style={styles.log} message={logMessage} />
    </View>
  );
};

export default NativeScreen;
