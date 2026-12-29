const { withDangerousMod } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

// Fixes fmt library consteval errors with Xcode 15+ / newer Clang versions.
// Firebase pods bundle an old fmt version that violates strict consteval rules.
// Injects FMT_USE_CONSTEVAL=0 into the post_install block of the generated Podfile.

module.exports = function withFmtFix(config) {
  return withDangerousMod(config, [
    'ios',
    (config) => {
      const podfilePath = path.join(config.modRequest.platformProjectRoot, 'Podfile');
      let podfile = fs.readFileSync(podfilePath, 'utf8');

      if (podfile.includes('FMT_USE_CONSTEVAL')) {
        return config;
      }

      const patch = `
  # Fix: fmt library consteval incompatibility with Xcode 15+ (Firebase pods)
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |build_config|
      build_config.build_settings['GCC_PREPROCESSOR_DEFINITIONS'] ||= ['$(inherited)']
      build_config.build_settings['GCC_PREPROCESSOR_DEFINITIONS'] << 'FMT_USE_CONSTEVAL=0'
    end
  end`;

      // Target only the post_install block — not any other `end` in the file
      podfile = podfile.replace(
        /(post_install do \|installer\|)([\s\S]*?)(^\s{2}end\nend\s*$)/m,
        (_, open, body, close) => `${open}${body}${patch}\n${close}`,
      );

      fs.writeFileSync(podfilePath, podfile);
      return config;
    },
  ]);
};
