/**
 * Builds Android native code only for the CPU architectures listed in URU_ANDROID_ABIS (comma-separated),
 * e.g. URU_ANDROID_ABIS=arm64-v8a. Set it per build profile in eas.json → env (the `preview` profile does);
 * when it's unset (the `apk` and `production` profiles) this plugin does nothing and every ABI is built.
 *
 * It overrides `reactNativeArchitectures` in android/gradle.properties during prebuild — the same property
 * expo-build-properties' `android.buildArchs` sets, without adding that dependency.
 */
const { withGradleProperties } = require('expo/config-plugins');

const VALID = new Set(['armeabi-v7a', 'arm64-v8a', 'x86', 'x86_64']);

module.exports = function withAndroidAbis(config) {
  const abis = (process.env.URU_ANDROID_ABIS ?? '').split(',').map((a) => a.trim()).filter(Boolean);
  if (!abis.length) return config;
  const unknown = abis.filter((a) => !VALID.has(a));
  if (unknown.length) throw new Error(`URU_ANDROID_ABIS has unknown ABI(s): ${unknown.join(', ')}. Use: ${[...VALID].join(', ')}`);

  return withGradleProperties(config, (cfg) => {
    cfg.modResults = cfg.modResults.filter((item) => !(item.type === 'property' && item.key === 'reactNativeArchitectures'));
    cfg.modResults.push({ type: 'property', key: 'reactNativeArchitectures', value: abis.join(',') });
    return cfg;
  });
};
